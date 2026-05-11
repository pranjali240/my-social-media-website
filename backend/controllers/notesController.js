const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
});

const Note = mongoose.model("Note", noteSchema);

module.exports = Note;

const getNotes = async (req, res) => {
  const notes = await Note.find();

  res.json(notes);
};

const createNote = async (req, res) => {
  const newNote = await Note.create({
    title: req.body.title,
  });

  res.json({
    message: "Note Added",
    note: newNote,
  });
};

const deleteNote = async (req, res) => {
  const noteId = req.params.id;

  await Note.findByIdAndDelete(noteId);

  res.json({
    message: "Note Deleted",
  });
};

const updateNote = async (req, res) => {
  const noteId = req.params.id;

  const updatedNote = await Note.findByIdAndUpdate(
    noteId,
    {
      title: req.body.title,
    },
    {
      new: true,
    },
  );

  res.json({
    message: "Note Updated",
    note: updatedNote,
  });
};

module.exports = {
  getNotes,
  createNote,
  deleteNote,
  updateNote,
};
