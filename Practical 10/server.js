// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Route to display log file
app.get('/logs', (req, res) => {
    const logFilePath = path.join(__dirname, 'error.log');

    fs.readFile(logFilePath, 'utf8', (err, data) => {
        if (err) {
            // Handle error if file is missing or inaccessible
            console.error('Error reading log file:', err.message);
            return res.status(500).send('<h2>Error: Could not read log file.</h2>');
        }

        // Show logs inside HTML page
        res.send(`
      <html>
        <head>
          <title>Server Logs</title>
        </head>
        <body>
          <h2>Application Error Logs</h2>
          <pre>${data}</pre>
        </body>
      </html>
    `);
    });
});

// Home route
app.get('/', (req, res) => {
    res.send('<h2>Welcome! Visit <a href="/logs">/logs</a> to view error logs.</h2>');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
