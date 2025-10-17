const express = require('express');
const { createOrder, getOrdersByUser } = require('../controllers/orderController');
const auth = require('../middleware/authMiddleware');
const router = express.Router();
router.post('/', auth, createOrder);
router.get('/myorders', auth, getOrdersByUser);
module.exports = router;