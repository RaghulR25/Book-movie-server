import express from "express";
import { getAllShows, addShow } from "../controllers/showController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getAllShows);
router.post("/", protect, addShow);

export default router;
