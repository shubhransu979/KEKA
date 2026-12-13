const router = require('express').Router();
const { body } = require('express-validator');
const { rateLimit } = require('express-rate-limit');
const ContactMessage = require('../models/ContactMessage');
const validate = require('../middleware/validate');

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false });

router.post(
  '/',
  limiter,
  body('name').isString().trim().isLength({ min: 1, max: 100 }),
  body('email').isEmail(),
  body('message').isString().trim().isLength({ min: 10, max: 2000 }).withMessage('must be 10 to 2000 characters'),
  validate,
  async (req, res) => {
    const { name, email, message } = req.body;
    await ContactMessage.create({ name, email, message });
    res.status(201).json({ success: true, data: null, message: 'Message received' });
  }
);

module.exports = router;
