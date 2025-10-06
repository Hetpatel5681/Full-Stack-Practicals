// app.js
const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware for EJS
app.set('view engine', 'ejs');
app.set('views', './views');

// Configure Multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // store in uploads folder
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname); // unique name
    }
});

// File filter (PDF only)
function fileFilter(req, file, cb) {
    const fileExt = path.extname(file.originalname).toLowerCase();
    if (fileExt === '.pdf') {
        cb(null, true);
    } else {
        cb(new Error('Only PDF files are allowed!'));
    }
}

// Multer upload setup
const upload = multer({
    storage,
    limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
    fileFilter
});

// Routes
app.get('/', (req, res) => {
    res.render('index', { message: null, error: null });
});

app.post('/upload', (req, res) => {
    upload.single('resume')(req, res, (err) => {
        if (err) {
            return res.render('index', { message: null, error: '❌ ' + err.message });
        }
        if (!req.file) {
            return res.render('index', { message: null, error: '❌ Please upload a file.' });
        }
        res.render('index', { message: ' Resume uploaded successfully!', error: null });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Job portal app running at http://localhost:${PORT}`);
});
