import express from "express";
import { register, login, logout, currentUser } from "../controllers/authController.js";

const router = express.Router();

// Auth API routes endpoints
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", currentUser);

export default router;