require('dotenv').config();
const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const apiRoutes = require('./routes/apiRoutes');
const pageController = require('./controllers/pageController');
const { initDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', pageRoutes);
app.use('/contact', contactRoutes);
app.use('/api', apiRoutes);

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Invalid JSON body' });
    }
    if (req.path === '/api' || req.path.startsWith('/api/')) {
        const status = err.status || err.statusCode || 500;
        return res.status(status).json({ error: status < 500 ? err.message : 'Internal server error' });
    }
    next(err);
});

app.use('/api', (req, res) => {
    res.status(404).json({ error: 'API route not found' });
});

app.use(pageController.get404);

initDb()
    .then(() => {
        console.log('Database connected and tables ready');
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Failed to initialize database:', err);
        process.exit(1);
    });