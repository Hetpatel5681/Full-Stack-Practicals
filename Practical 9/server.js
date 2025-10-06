// server.js
const express = require('express');
const app = express();

// Middleware (optional, good for scalability)
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to our site');
});

// Start server
const PORT = 5000; // you can change the port if needed
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
