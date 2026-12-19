const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const pageController = require('./controllers/pageController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.use('/', pageRoutes);
app.use('/contact', contactRoutes);

app.use(pageController.get404);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});