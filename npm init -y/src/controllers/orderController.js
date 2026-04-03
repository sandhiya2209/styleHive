// src/controllers/orderController.js
const Order = require('../models/Order');

// POST /api/orders  (protected)
const createOrder = async (req, res, next) => {
  try {
    const { items, address, payment, delivery, bill } = req.body;

    if (!items || items.length === 0)
      return res.status(400).json({ success: false, message: 'No items in order.' });

    const order = await Order.create({
      user: req.user._id,
      items,
      address,
      payment,
      delivery,
      bill,
    });

    res.status(201).json({ success: true, message: 'Order placed successfully!', order });
  } catch (err) { next(err); }
};

// GET /api/orders  (protected) — user's own orders
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (err) { next(err); }
};

// GET /api/orders/:id  (protected)
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id, user: req.user._id });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
    res.status(200).json({ success: true, order });
  } catch (err) { next(err); }
};

module.exports = { createOrder, getMyOrders, getOrderById };
