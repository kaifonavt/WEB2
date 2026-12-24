const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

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
            <title>Practice Task 5</title>
        </head>
        <body>
            <h1>Server is running!</h1>
            <p>Use the links below to test the routes:</p>
            <ul>
                <li><a href="/hello?name=Alex">/hello?name=Alex</a> (valid)</li>
                <li><a href="/hello">/hello</a> (missing name - 400)</li>
                <li><a href="/user/42">/user/42</a> (route param)</li>
                <li><a href="/status">/status</a> (server status)</li>
                <li><a href="/sum?a=5&b=3">/sum?a=5&amp;b=3</a> (valid)</li>
                <li><a href="/sum?a=5&b=abc">/sum?a=5&amp;b=abc</a> (invalid - 400)</li>
                <li><a href="/sum?a=5">/sum?a=5</a> (missing b - 400)</li>
                <li><a href="/unknown">/unknown</a> (404 test)</li>
            </ul>
        </body>
        </html>
    `);
});

app.get('/hello', (req, res) => {
    const name = typeof req.query.name === 'string' ? req.query.name.trim() : '';

    if (!name) {
        return res.status(400).json({ error: 'Query parameter "name" is required.' });
    }

    res.json({ message: `Hello, ${name}` });
});

app.get('/user/:id', (req, res) => {
    const { id } = req.params;
    res.json({ id, role: 'user' });
});

app.get('/status', (req, res) => {
    res.json({
        status: 'running',
        time: new Date().toISOString()
    });
});

app.get('/sum', (req, res) => {
    const { a, b } = req.query;

    if (
        typeof a !== 'string' ||
        typeof b !== 'string' ||
        a.trim() === '' ||
        b.trim() === ''
    ) {
        return res.status(400).json({ error: 'Both query parameters "a" and "b" are required.' });
    }

    const numA = Number(a);
    const numB = Number(b);

    if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
        return res.status(400).json({ error: 'Both query parameters "a" and "b" must be valid numbers.' });
    }

    res.json({ a: numA, b: numB, sum: numA + numB });
});

app.use((req, res) => {
    res.status(404).send('404 - Page not found');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
