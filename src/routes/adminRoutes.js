const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminControllers.js');

router.get('/admin', adminController.admin);
router.get('/admin/create', adminController.create);
router.post('/admin/create', adminController.store);
router.get('/admin/edit/:id', adminController.edit);
router.put('/admin/edit/:id', adminController.update);
router.delete('/admin/delete/:id', adminController.delete);

module.exports = router;
