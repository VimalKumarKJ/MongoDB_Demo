import { getNotes, createNotes, getNotesStats, getDailyStats } from "../controllers/notes.controller.js";
import express from 'express';

const router = express.Router();

router.get("/", getNotes);
router.post("/", createNotes);
router.get("/stats", getNotesStats);
router.get("/daily-stats", getDailyStats);

export default router;