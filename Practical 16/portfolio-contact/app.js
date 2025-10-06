// app.js
const express = require('express');
const nodemailer = require('nodemailer');
require('dotenv').config();
console.log("Email:", process.env.EMAIL_USER, "Pass:", process.env.EMAIL_PASS ? "Loaded" : "Missing");



const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', './views');

// Routes
app.get('/', (req, res) => {
    res.render('contact', { message: null, error: null });
});

app.post('/send', async (req, res) => {
    const { name, email, msg } = req.body;

    // Validation
    if (!name || !email || !msg) {
        return res.render('contact', { message: null, error: '❌ All fields are required.' });
    }

    try {
        // Configure transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'hetpatel5681@gmail.com',
                pass: 'evnm arsb zsws zakt'
            }
        });

        // Mail options
        let mailOptions = {
            from: email,
            to: process.env.EMAIL_USER,
            subject: `New Contact Form Message from ${name}`,
            text: msg
        };

        // Send mail
        await transporter.sendMail(mailOptions);

        res.render('contact', { message: '✅ Your message has been sent successfully!', error: null });

    } catch (err) {
        console.error(err);
        res.render('contact', { message: null, error: '❌ Failed to send message. Please try again.' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Portfolio contact app running at http://localhost:${PORT}`);
});
