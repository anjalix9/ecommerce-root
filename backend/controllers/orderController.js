const Order = require('../models/orderModel');


exports.createOrder = async (req, res) => {
try {
const { orderItems, shippingAddress, totalPrice } = req.body;
if (!orderItems || orderItems.length === 0) return res.status(400).json({ message: 'No order items' });
const order = new Order({ user: req.user._id, orderItems, shippingAddress, totalPrice });
const created = await order.save();
res.status(201).json(created);
} catch (err) {
res.status(500).json({ message: 'Server error' });
}
};


exports.getOrdersByUser = async (req, res) => {
try {
const orders = await Order.find({ user: req.user._id }).populate('orderItems.product');
res.json(orders);
} catch (err) {
res.status(500).json({ message: 'Server error' });
}
};