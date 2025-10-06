require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json()); // parse JSON
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.log("❌ MongoDB connection error:", err));

// Note model
const noteSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

const Note = mongoose.model('Note', noteSchema);

// ----------------- ROUTES -----------------

// Create a new note
app.post('/notes', async (req, res) => {
    try {
        const { title, content } = req.body;
        const note = new Note({ title, content });
        await note.save();
        res.status(201).json({ message: "Note created", note });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get all notes
app.get('/notes', async (req, res) => {
    try {
        const notes = await Note.find().sort({ timestamp: -1 });
        res.json(notes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get a single note by ID
app.get('/notes/:id', async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({ error: "Note not found" });
        res.json(note);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update a note
app.put('/notes/:id', async (req, res) => {
    try {
        const { title, content } = req.body;
        const note = await Note.findByIdAndUpdate(
            req.params.id,
            { title, content, timestamp: Date.now() },
            { new: true, runValidators: true }
        );
        if (!note) return res.status(404).json({ error: "Note not found" });
        res.json({ message: "Note updated", note });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Delete a note
app.delete('/notes/:id', async (req, res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);
        if (!note) return res.status(404).json({ error: "Note not found" });
        res.json({ message: "Note deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Notes API running at http://localhost:${PORT}`);
});
