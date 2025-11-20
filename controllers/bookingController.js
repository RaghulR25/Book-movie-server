import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Show from "../models/Show.js";

export const createBooking = async (req, res) => {
  const userId = req.user._id.toString();
  const { showId, bookedSeats, isPaid } = req.body;

  if (!showId || !bookedSeats || bookedSeats.length === 0)
    return res.status(400).json({ message: "Missing showId or seats" });

  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    const show = await Show.findById(showId).session(session);
    if (!show) {
      await session.abortTransaction();
      return res.status(404).json({ message: "Show not found" });
    }

    const occ = show.occupiedSeats || new Map();
    for (const s of bookedSeats) {
      const existing = occ.get ? occ.get(s) : occ[s];
      if (existing) {
        await session.abortTransaction();
        return res.status(409).json({ message: `Seat ${s} already booked` });
      }
    }

    const update = {};
    for (const s of bookedSeats) update[`occupiedSeats.${s}`] = userId;

    await Show.updateOne({ _id: showId }, { $set: update }).session(session);

    const totalAmount = bookedSeats.length * (show.price || 0);
    const booking = await Booking.create(
      [
        {
          user: userId,
          show: showId,
          bookedSeats,
          totalAmount,
          isPaid: !!isPaid
        }
      ],
      { session }
    );

    await session.commitTransaction();
    res.status(201).json(booking[0]);
  } catch (err) {
    await session.abortTransaction();
    res.status(500).json({ message: err.message });
  } finally {
    session.endSession();
  }
};

export const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate("show");
  res.json(bookings);
};
