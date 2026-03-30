import { Note } from "../models/note.model.js";
import { AppError } from "../error/AppError.js";

export const getNotes = async (req, res) => {
  const {
    completed,
    search,
    page = "1",
    limit = "5",
    sort = "createdAt",
    order = "desc",
  } = req.query;

  const filter = {}; //mapping the filter with its attributes
  if (completed === "true") filter.completed = true;
  if (completed === "false") filter.completed = false;

  if (search) {
    filter.$text = { $search: search };
  }

  const notes = await Note.find(filter).sort({
    [sort]: order === "asc" ? 1 : -1,
  });
  // .explain("executionStats")
  return res.status(200).json({
    success: true,
    data: notes,
  });
};

export const createNotes = async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return next(new AppError("Text is required!", 400));
  }

  const newNote = await Note.create({ text });

  return res.status(201).json({
    success: true,
    newNote: newNote,
  });
};

export const getNotesStats = async (req, res) => {
  const stats = await Note.aggregate([
    {
      $group: {
        _id: "$completed",
        total: { $sum: 1 },
      },
    },
  ]);

  return res.status(200).json({
    success: true,
    data: stats,
  });
};

export const getDailyStats = async (req, res) => {
  const dailyStats = await Note.aggregate([
    {
      $group: {
        _id: {
          year: { $year: { $toDate: "$createdAt" } },
          month: { $month: { $toDate: "$createdAt" } },
          day: { $dayOfMonth: { $toDate: "$createdAt" } },
        },
        total: { $sum: 1 },
      },
    },
    { $sort: { "_id.year": -1, "_id.month": -1, "_id.day": -1 } },
  ]);

  return res.status(200).json({
    success: true,
    data: dailyStats,
  });
};
