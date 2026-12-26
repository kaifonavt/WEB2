const path = require('path');

const escapeHtml = (str) =>
    String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

exports.getHome = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
};

exports.getAbout = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'about.html'));
};

exports.getSearch = (req, res) => {
    const { q } = req.query;

    if (typeof q !== 'string' || !q.trim()) {
        return res.status(400).send('Bad Request: Query parameter "q" is required.');
    }

    const safeQuery = escapeHtml(q.trim());

    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SplitBill — Search</title>
    <link rel="stylesheet" href="/style.css" />
</head>
<body>
<header class="site-header">
    <nav class="nav">
        <a href="/" class="nav-link">Home</a>
        <a href="/about" class="nav-link">About</a>
        <a href="/contact" class="nav-link">Contact</a>
        <a href="/search?q=trip" class="nav-link active">Search</a>
        <a href="/item/1" class="nav-link">Item 1</a>
    </nav>
</header>

<main class="container">
    <section class="section">
        <h1>Search Results</h1>
        <p>You searched for: <strong>${safeQuery}</strong></p>
    </section>
</main>

<footer class="site-footer">
    <p>Built with Node.js &amp; Express.js</p>
</footer>
</body>
</html>
  `);
};

exports.getItem = (req, res) => {
    const safeId = escapeHtml(req.params.id);

    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SplitBill — Item ${safeId}</title>
    <link rel="stylesheet" href="/style.css" />
</head>
<body>
<header class="site-header">
    <nav class="nav">
        <a href="/" class="nav-link">Home</a>
        <a href="/about" class="nav-link">About</a>
        <a href="/contact" class="nav-link">Contact</a>
        <a href="/search?q=trip" class="nav-link">Search</a>
        <a href="/item/1" class="nav-link active">Item 1</a>
    </nav>
</header>

<main class="container">
    <section class="section">
        <h1>Expense Item Details</h1>
        <p>Requested item ID: <strong>${safeId}</strong></p>
    </section>
</main>

<footer class="site-footer">
    <p>Built with Node.js &amp; Express.js</p>
</footer>
</body>
</html>
  `);
};

exports.get404 = (req, res) => {
    res.status(404).sendFile(path.join(__dirname, '..', 'views', '404.html'));
};