import Show from "../models/Show.js";

export const getAllShows = async (req, res) => {
  const shows = await Show.find().populate("movie");
  res.json(shows);
};

export const addShow = async (req, res) => {
  const show = await Show.create(req.body);
  res.status(201).json(show);
};
