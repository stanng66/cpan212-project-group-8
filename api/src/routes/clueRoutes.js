import express from "express";
import {
    getClues,
    getClueById,
    createClue,
    updateClue,
    deleteClue,
    getArtworkById,
    getClueArtworkImage
} from "../controllers/clueController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = express.Router();

router.get("/", getClues);
router.get("/:id", getClueById);
router.post("/", requireAuth, createClue);
router.put("/:id", requireAuth, updateClue);
router.delete("/:id", requireAuth, deleteClue);
router.get("/artwork/:id", getArtworkById);
router.get("/artwork/image/:imageId", getClueArtworkImage);

export default router;
