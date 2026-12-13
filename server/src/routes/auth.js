const router = require('express').Router();
const { body } = require('express-validator');
const { rateLimit } = require('express-rate-limit');
const c = require('../controllers/authController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { PUBLIC_ROLES } = require('../config/roles');

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: true, legacyHeaders: false });

router.post(
  '/register',
  limiter,
  body('name').trim().notEmpty(),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('must be at least 8 characters'),
  body('role').isIn(PUBLIC_ROLES).withMessage(`must be one of ${PUBLIC_ROLES.join(', ')}`),
  validate,
  c.register
);
router.post(
  '/login',
  limiter,
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
  validate,
  c.login
);
router.get('/me', auth, c.me);

module.exports = router;
