const express = require('express');
const router = express.Router();
const authController = require('../controllers/authControllers.js');

router.get('/auth/login', authController.login);
router.post('/auth/login', authController.loginProcess);
router.get('/auth/register', authController.register);
router.post('/auth/register', authController.registerProcess);
router.get('/auth/logout', authController.logout);

module.exports = router;
