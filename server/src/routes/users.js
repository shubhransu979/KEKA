const router = require('express').Router();
const { body, param } = require('express-validator');
const c = require('../controllers/userController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const validate = require('../middleware/validate');
const { ROLES } = require('../config/roles');

const admins = role('superadmin', 'hr_admin', 'college_admin');
const id = param('id').isMongoId();

router.use(auth);
router.get('/', admins, c.list);
router.post(
  '/',
  admins,
  body('name').trim().notEmpty(),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }),
  body('role').isIn(ROLES),
  validate,
  c.create
);
router.get('/:id', id, validate, c.get);
router.put(
  '/:id',
  admins,
  id,
  body('name').optional().trim().notEmpty(),
  body('email').optional().isEmail().normalizeEmail(),
  body('password').optional({ values: 'falsy' }).isLength({ min: 8 }),
  body('role').optional().isIn(ROLES),
  body('isActive').optional().isBoolean().toBoolean(),
  validate,
  c.update
);
router.delete('/:id', admins, id, validate, c.remove);

module.exports = router;
