// app.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', './views');

// Route: Show Form
app.get('/', (req, res) => {
    res.render('index', { error: null });
});

// Route: Handle Form Submission
app.post('/submit', (req, res) => {
    const { income1, income2 } = req.body;

    const a = parseFloat(income1);
    const b = parseFloat(income2);

    // Validation
    if (isNaN(a) || isNaN(b)) {
        return res.render('index', { error: '❌ Please enter valid numbers for both incomes.' });
    }

    const totalIncome = a + b;

    res.render('result', { totalIncome });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Tax form app running at http://localhost:${PORT}`);
});
