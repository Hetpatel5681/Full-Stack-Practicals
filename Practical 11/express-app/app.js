// app.js
const express = require('express');
const app = express();
const PORT = 3000;

// Import home route
const homeRoute = require('./routes/home');

// Middleware for JSON (optional for future use)
app.use(express.json());

// Use routes
app.use('/home', homeRoute);

// Default route
app.get('/', (req, res) => {
    res.send('Welcome to the Express App Base Template!');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
