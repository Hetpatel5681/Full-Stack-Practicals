// app.js
const express = require('express');
const session = require('express-session');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', './views');

// Session setup
app.use(session({
    secret: 'library_secret_key', // change in production
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 600000 } // session expires in 10 mins
}));

// Login Page
app.get('/', (req, res) => {
    res.render('login', { error: null });
});

// Handle Login
app.post('/login', (req, res) => {
    const { name } = req.body;

    if (!name || name.trim() === '') {
        return res.render('login', { error: '❌ Please enter your name.' });
    }

    // Create session
    req.session.user = {
        name: name,
        loginTime: new Date().toLocaleString()
    };

    res.redirect('/profile');
});

// Profile Page
app.get('/profile', (req, res) => {
    if (!req.session.user) {
        return res.redirect('/');
    }

    res.render('profile', { user: req.session.user });
});

// Logout
app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.send('Error destroying session');
        }
        res.redirect('/');
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Library portal running at http://localhost:${PORT}`);
});

