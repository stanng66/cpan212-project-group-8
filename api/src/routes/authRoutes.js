import express from "express";
import { register, login, logout, currentUser } from "../controllers/authController.js";
import { loginLimiter } from "../middleware/rateLimit.js";

const router = express.Router();

// Auth API routes endpoints
router.post("/register", loginLimiter, register);   // apply rate limit on register route
router.post("/login", loginLimiter, login);         // apply rate limit on login route
router.post("/logout", logout);
router.get("/me", currentUser);

export default router;