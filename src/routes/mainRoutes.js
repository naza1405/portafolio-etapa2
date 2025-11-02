const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainControllers.js');

router.get('/home', mainController.home);
router.get('/contact', mainController.contact);

module.exports = router;
