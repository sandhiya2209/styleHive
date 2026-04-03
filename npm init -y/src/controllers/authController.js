// src/controllers/authController.js
const jwt  = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

const sanitizeUser = (user) => ({
  _id:       user._id,
  name:      user.name,
  email:     user.email,
  avatar:    user.avatar,
  wishlist:  user.wishlist,
  addresses: user.addresses,
  createdAt: user.createdAt,
});

// POST /api/auth/signup
const signup = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, message: errors.array()[0].msg });

    const { name, email, password } = req.body;

    if (await User.findOne({ email }))
      return res.status(400).json({ success: false, message: 'Email already registered. Please log in.' });

    const user  = await User.create({ name, email, password });
    const token = generateToken(user._id);

    res.status(201).json({ success: true, message: `Welcome to StyleHive, ${user.name}!`, token, user: sanitizeUser(user) });
  } catch (err) { next(err); }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, message: errors.array()[0].msg });

    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });

    const token = generateToken(user._id);
    res.status(200).json({ success: true, message: `Welcome back, ${user.name}!`, token, user: sanitizeUser(user) });
  } catch (err) { next(err); }
};

// GET /api/auth/me  (protected)
const getMe = (req, res) =>
  res.status(200).json({ success: true, user: sanitizeUser(req.user) });

// PUT /api/auth/wishlist  (protected)
const updateWishlist = async (req, res, next) => {
  try {
    const { productId, action } = req.body; // action: 'add' | 'remove'
    const user = req.user;

    if (action === 'add' && !user.wishlist.includes(productId))
      user.wishlist.push(productId);
    else if (action === 'remove')
      user.wishlist = user.wishlist.filter(id => id !== productId);

    await User.findByIdAndUpdate(user._id, { wishlist: user.wishlist });
    res.status(200).json({ success: true, wishlist: user.wishlist });
  } catch (err) { next(err); }
};

module.exports = { signup, login, getMe, updateWishlist };
