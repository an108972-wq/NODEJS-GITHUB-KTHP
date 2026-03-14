const express = require('express');
const router = express.Router();
const itemController = require('../controllers/item.controller');

router.get('/dashboard', itemController.renderDashboard);
router.post('/items/add', itemController.addItem);

module.exports = router;