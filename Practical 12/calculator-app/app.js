// app.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true })); // to handle form data
app.set('view engine', 'ejs'); // use ejs templates
app.set('views', './views');

// Routes
app.get('/', (req, res) => {
    res.render('index', { result: null, error: null });
});

app.post('/calculate', (req, res) => {
    const { num1, num2, operation } = req.body;

    // Convert inputs to numbers
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    // Validate inputs
    if (isNaN(a) || isNaN(b)) {
        return res.render('index', { result: null, error: '❌ Please enter valid numbers.' });
    }

    let result;

    switch (operation) {
        case 'add':
            result = a + b;
            break;
        case 'subtract':
            result = a - b;
            break;
        case 'multiply':
            result = a * b;
            break;
        case 'divide':
            if (b === 0) {
                return res.render('index', { result: null, error: '❌ Cannot divide by zero.' });
            }
            result = a / b;
            break;
        default:
            return res.render('index', { result: null, error: '❌ Invalid operation.' });
    }

    res.render('index', { result, error: null });
});

// Start server
app.listen(PORT, () => {
    console.log(`Calculator app running at http://localhost:${PORT}`);
});
