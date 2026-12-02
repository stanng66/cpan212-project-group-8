import session from "express-session";
import MongoStore from "connect-mongo";

const mongoUrl = process.env.MONGODB_URI;
const secret = process.env.SESSION_SECRET;

if (!mongoUrl) {
    console.error("MONGODB_URI is not set");
    process.exit(1);
}

// The server refuses to start if SESSION_SECRET is missing.
if (!secret) {
    console.error("SESSION_SECRET is not set");
    process.exit(1);
}

const store = MongoStore.create({
    mongoUrl,
    collectionName: "sessions"
});

export const sessionMiddleware = session({
    secret,
    store,

    resave: false,
    saveUninitialized: false,

    // The cookie is httpOnly, sameSite: 'lax', and secure in production.
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000
    }
});