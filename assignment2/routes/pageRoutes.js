const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');

router.get('/', pageController.getHome);
router.get('/about', pageController.getAbout);
router.get('/search', pageController.getSearch);
router.get('/item/:id', pageController.getItem);

module.exports = router;