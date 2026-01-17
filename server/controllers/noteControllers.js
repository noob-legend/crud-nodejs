import Note from "../models/Note.js";

//create
export const createNote = async (req, res) => {
  const note = await Note.create(req.body);
  res.status(201).json(note);
};

//read all
export const getNotes = async (req, res) => {
  const notes = await Note.find({});
  res.status(200).json(notes);
};
//read single
export const getNoteById = async (req, res) => {
  const { id } = req.params;
  const note = await Note.findById(id);
  res.status(200).json(note);
};

//update
export const updateNote = async (req, res) => {
  const { id } = req.params;
  const note = await Note.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });
  res.status(200).json(note);
};

//delete
export const deleteNote = async (req, res) => {
  const { id } = req.params;
  await Note.findByIdAndDelete(id);
  res.status(204).json({});
};
