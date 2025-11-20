import express from "express";
import { getAllMovies, getMovieById, addMovie } from "../controllers/movieController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getAllMovies);
router.get("/:id", getMovieById);
router.post("/", protect, addMovie);

export default router;
