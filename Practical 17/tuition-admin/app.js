// Load environment variables
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log("✅ MongoDB Atlas connected"))
    .catch(err => console.log("❌ MongoDB connection error:", err));

// Student Model
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: Number,
    grade: String,
    email: String
});

const Student = mongoose.model('Student', studentSchema);

// ----------------- ROUTES -----------------

// Home - list all students
app.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        res.render('index', { students });
    } catch (err) {
        res.send("Error fetching students: " + err);
    }
});

// Add Student form
app.get('/add', (req, res) => {
    res.render('add');
});

// Add Student POST
app.post('/add', async (req, res) => {
    try {
        const { name, age, grade, email } = req.body;
        const student = new Student({ name, age, grade, email });
        await student.save();
        res.redirect('/');
    } catch (err) {
        res.send("Error adding student: " + err);
    }
});

// Edit Student form
app.get('/edit/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.render('edit', { student });
    } catch (err) {
        res.send("Error fetching student: " + err);
    }
});

// Update Student POST
app.post('/edit/:id', async (req, res) => {
    try {
        const { name, age, grade, email } = req.body;
        await Student.findByIdAndUpdate(req.params.id, { name, age, grade, email });
        res.redirect('/');
    } catch (err) {
        res.send("Error updating student: " + err);
    }
});

// Delete Student
app.get('/delete/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        res.send("Error deleting student: " + err);
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Tuition Admin Panel running at http://localhost:${PORT}`);
});
