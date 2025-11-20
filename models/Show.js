import mongoose from "mongoose";

const showSchema = new mongoose.Schema(
  {
    movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
    showDateTime: Date,
    price: { type: Number, default: 200 },
    totalSeats: { type: Number, default: 50 },
    occupiedSeats: { type: Map, of: String } // key: seat, value: userId
  },
  { timestamps: true }
);

export default mongoose.model("Show", showSchema);
