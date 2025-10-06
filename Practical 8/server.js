const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

const counterFile = path.join(__dirname, 'counter.json');

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Helper Functions
function readCounter() {
    if (!fs.existsSync(counterFile)) fs.writeFileSync(counterFile, JSON.stringify({ count: 0 }));
    const data = fs.readFileSync(counterFile);
    return JSON.parse(data).count;
}

function writeCounter(count) {
    fs.writeFileSync(counterFile, JSON.stringify({ count }));
}

// Routes
app.get('/count', (req, res) => {
    const count = readCounter();
    res.json({ count });
});

app.post('/count', (req, res) => {
    let count = readCounter();
    const { change } = req.body;
    count += change;
    if (count < 0) count = 0;
    writeCounter(count);
    res.json({ count });
});

app.post('/reset', (req, res) => {
    writeCounter(0);
    res.json({ count: 0 });
});

app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
