// routes/home.js
const express = require('express');
const router = express.Router();

// GET /home
router.get('/', (req, res) => {
    res.send('Hello, welcome to your dashboard page!');
});

module.exports = router;
