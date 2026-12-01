import bcrypt from "bcryptjs";
import User from "../models/User.js";

export async function register(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            error: {message: "Email and password are required"}
        });
    }

    // Pass words are at least 8 characters
    if (password.length < 8) {
        return res.status(400).json({
            error: {message: "Password must be at least 8 characters"}
        });
    }

    // Passwords are at most 72 bytes
    if (Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({
            error: {message: "Password must be at most 72 bytes"}
        });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({
            error: {
                message: "Email already exists"
            }
        });
    }

    // The session is regenerated on register and login.
    req.session.regenerate((err) => {
    if (err) {
        return res.status(500).json({error: {message: "Session error"}});
    }
        req.session.userId = user._id;

        return res.status(201).json(user);
    });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({email, passwordHash});

    return res.status(201).json(user);
}

export async function login(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    // A wrong email and a wrong password get the same 401 message.
    const invalidResponse = () => res.status(401).json({error: {message: "Invalid email or password"}});

    if (!user) {
        return invalidResponse();
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
        return invalidResponse();
    }

    // The session is regenerated on register and login.
    req.session.regenerate((err) => {
    if (err) {
        return res.status(500).json({error: {message: "Session error"}});
    }

    req.session.userId = user._id;

    return res.status(200).json(user);
});

    return res.status(200).json(user);
}

export async function logout(req, res) {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: {message: "Logout failed"}});
        }
        res.clearCookie("connect.sid");

        return res.status(204).end();
    });
}

export async function currentUser(req, res) {
     if (!req.session.userId) {
        return res.status(401).json({error: {message: "Unauthorized"}});
    }

    const user = await User.findById(req.session.userId);

    if (!user) {
        return res.status(401).json({error: {message: "Unauthorized"}});
    }

    return res.status(200).json(user);
}