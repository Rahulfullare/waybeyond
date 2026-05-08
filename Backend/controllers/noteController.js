const Note = require("../models/Note");

exports.getNotes = async (req, res) => {
  const notes = await Note.find({ userId: req.user.id });
  res.json(notes);
};

exports.createNote = async (req, res) => {
  const note = await Note.create({
    userId: req.user.id,
    title: req.body.title,
    content: req.body.content
  });

  res.json(note);
};

exports.updateNote = async (req, res) => {
  const { id } = req.params;

  const note = await Note.findOneAndUpdate(
    { _id: id, userId: req.user.id }, 
    {
      title: req.body.title,
      content: req.body.content
    },
    { new: true }
  );

  if (!note) {
    return res.status(404).json({ msg: "Note not found" });
  }

  res.json(note);
};


exports.deleteNote = async (req, res) => {
  const { id } = req.params;

  const note = await Note.findOneAndDelete({
    _id: id,
    userId: req.user.id
  });

  if (!note) {
    return res.status(404).json({ msg: "Note not found" });
  }

  res.json({ msg: "Note deleted successfully" });
};