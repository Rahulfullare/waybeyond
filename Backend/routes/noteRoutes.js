const router = require("express").Router();
const note = require("../controllers/noteController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, note.getNotes);

router.post("/", auth, note.createNote);

router.put("/:id", auth, note.updateNote);

router.delete("/:id", auth, note.deleteNote);

module.exports = router;