const express = require('express');
const router = express.Router();
const portfolioController = require('../controllers/portfolioControllers.js');

router.get('/portfolio', portfolioController.portfolio);
router.get('/portfolio/item/:id', portfolioController.itemDetail);
router.post('/portfolio/item/:id/add', portfolioController.addItem);

module.exports = router;
