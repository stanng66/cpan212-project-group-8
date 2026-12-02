import {Router} from "express";
import {createNotebookEntry, getNotebookEntries, getNotebookEntryById, updateNotebookEntry, deleteNotebookEntry} from "../controllers/notebookController.js";
import { validateNotebookEntry } from "../validators/notebookValidator.js";
import { requireAuth } from "../middleware/requireAuth.js";
const router=Router();

router.get("/",getNotebookEntries);

router.post("/", requireAuth, validateNotebookEntry, createNotebookEntry);
router.put("/:id", requireAuth, validateNotebookEntry, updateNotebookEntry);
router.get("/:id", requireAuth, getNotebookEntryById);

router.delete("/:id", requireAuth, deleteNotebookEntry);

export default router;