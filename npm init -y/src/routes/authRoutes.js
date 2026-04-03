// src/routes/authRoutes.js
const express  = require('express');
const { body } = require('express-validator');
const { signup, login, getMe, updateWishlist } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const signupRules = [
  body('name').trim().notEmpty().withMessage('Name is required.').isLength({ min: 2 }).withMessage('Name must be at least 2 characters.'),
  body('email').trim().isEmail().withMessage('Enter a valid email.').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.').matches(/\d/).withMessage('Password must contain at least one number.'),
];

const loginRules = [
  body('email').trim().isEmail().withMessage('Enter a valid email.').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required.'),
];

router.post('/signup',    signupRules, signup);
router.post('/login',     loginRules,  login);
router.get('/me',         protect,     getMe);
router.put('/wishlist',   protect,     updateWishlist);

module.exports = router;
