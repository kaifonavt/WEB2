const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.txt');

app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Practice Task 6 - Event Loop</title>
        </head>
        <body>
            <h1>Node.js Event Loop &amp; Async Demo</h1>
            <p>Use the links below to test blocking vs non-blocking operations:</p>
            <ul>
                <li><a href="/fast">/fast</a> - Immediate JSON response</li>
                <li><a href="/slow-async">/slow-async</a> - 3s non-blocking delay (setTimeout)</li>
                <li><a href="/slow-blocking">/slow-blocking</a> - 3s blocking delay (busy loop)</li>
                <li><a href="/file-async">/file-async</a> - Read data.txt asynchronously (fs.readFile)</li>
                <li><a href="/file-sync">/file-sync</a> - Read data.txt synchronously (fs.readFileSync)</li>
                <li><a href="/status">/status</a> - Server status and current time</li>
            </ul>
        </body>
        </html>
    `);
});

app.get('/fast', (req, res) => {
    res.json({ route: '/fast', message: 'Fast response' });
});

app.get('/slow-async', (req, res) => {
    const delayMs = 3000;
    setTimeout(() => {
        res.json({ route: '/slow-async', delayMs, type: 'async' });
    }, delayMs);
});

app.get('/slow-blocking', (req, res) => {
    const delayMs = 3000;
    const end = Date.now() + delayMs;
    while (Date.now() < end) {
        // Busy loop simulating CPU-blocking work
    }
    res.json({ route: '/slow-blocking', delayMs, type: 'blocking' });
});

app.get('/file-async', (req, res) => {
    fs.readFile(DATA_FILE, (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to read data.txt' });
        }
        res.json({
            route: '/file-async',
            bytes: data.length,
            preview: data.toString('utf8').slice(0, 50)
        });
    });
});

app.get('/file-sync', (req, res) => {
    try {
        const data = fs.readFileSync(DATA_FILE);
        res.json({
            route: '/file-sync',
            bytes: data.length,
            preview: data.toString('utf8').slice(0, 50)
        });
    } catch (err) {
        res.status(500).json({ error: 'Failed to read data.txt' });
    }
});

app.get('/status', (req, res) => {
    res.json({
        server: 'running',
        time: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
