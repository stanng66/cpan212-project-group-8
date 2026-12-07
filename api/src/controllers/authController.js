import bcrypt from "bcryptjs";
import User from "../models/User.js";

export async function register(req, res) {
    try {
        const { username, email, password } = req.body ?? {};

        if (typeof username !== "string" || !username.trim() || typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
            return res.status(400).json({error: { message: "Username, email and password are required" }});
        }

        const normalizedUsername = username.trim();
        const normalizedEmail = email.trim().toLowerCase();
        // Checks if it resembles a valid email address
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({error: { message: "Please provide a valid email address" }});
        }

        // Pass words are at least 8 characters
        if (password.length < 8) {
            return res.status(400).json({error: {message: "Password must be at least 8 characters"}});
        }

        // Passwords are at most 72 bytes
        if (Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                error: {message: "Password must be at most 72 bytes"}
            });
        }

        // Check if email already exists
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({error: {message: "Email already exists"}});
        }

        // Check if username already exists.
        const existingUsername = await User.findOne({username: normalizedUsername});

        if (existingUsername) {
            return res.status(400).json({
                error: {message: "Username already exists"}
            });
        }

        // Hash the password before storing it.
        const passwordHash = await bcrypt.hash(password, 10);

        // Create the user before regenerating the session.
        const user = await User.create({username: normalizedUsername, email: normalizedEmail, passwordHash});

        // Regenerate the session after registration.
        await new Promise((resolve, reject) => {
            req.session.regenerate((err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        req.session.userId = user._id;

        // Save the new session before responding.
        await new Promise((resolve, reject) => {
            req.session.save((err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        return res.status(201).json({message: "Registration successful",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        // Handle duplicate email race conditions.
        if (error.code === 11000) {
            const message = error.keyPattern?.username
                ? "Username already exists"
                : "Email already exists";

            return res.status(400).json({
                error: { message }
            });
        }

        console.error("Registration error:", error);
        return res.status(500).json({
            error: { message: "Registration failed" }
        });
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body ?? {};

        // A wrong email and a wrong password get the same 401 message.
        const invalidResponse = () => res.status(401).json({error: {message: "Invalid email or password"}});

        if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
            return invalidResponse();
        }

        if (Buffer.byteLength(password, "utf8") > 72) {
            return invalidResponse();
        }

        const normalizedEmail = email.trim().toLowerCase();
        // Checks if it resembles a valid email address
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({error: { message: "Please provide a valid email address" }});
        }
        
        const user = await User.findOne({ email: normalizedEmail }).select("+passwordHash");

        if (!user) {
            return invalidResponse();
        }

        const passwordMatches = await bcrypt.compare(password, user.passwordHash);

        if (!passwordMatches) {
            return invalidResponse();
        }

        // The session is regenerated on register and login.
        await new Promise((resolve, reject) => {
            req.session.regenerate((err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        req.session.userId = user._id;

        // Save the session before responding.
        await new Promise((resolve, reject) => {
            req.session.save((err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        return res.status(200).json(user);

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({error: { message: "Login failed" }});
    }
}

export async function logout(req, res) {
    if (!req.session) {
        return res.status(204).end();
    }
    
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: {message: "Logout failed"}});
        }
        res.clearCookie("connect.sid");

        return res.status(204).end();
    });
}

export async function currentUser(req, res) {
    try {
         if (!req.session.userId) {
            return res.status(401).json({error: {message: "Unauthorized"}});
        }

        const user = await User.findById(req.session.userId);

        if (!user) {
            return res.status(401).json({error: {message: "Unauthorized"}});
        }

        return res.status(200).json(user);
    } catch (error) {
         console.error("Current user error:", error);

        return res.status(500).json({
            error: { message: "Unable to retrieve current user" }
        });
    }
}