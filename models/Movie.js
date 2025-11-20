import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    overview: String,
    genres: [{ name: String }],
    release_date: String,
    poster_path: String,
    runtime: Number,
    vote_average: Number,
    vote_count: Number
  },
  { timestamps: true }
);

export default mongoose.model("Movie", movieSchema);
