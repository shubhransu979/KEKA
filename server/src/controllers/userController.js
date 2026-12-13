const User = require('../models/User');
const { MANAGEABLE, ROLE_MODULE } = require('../config/roles');
const { ApiError } = require('../middleware/error');
const { hashPassword } = require('../services/authService');

const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

// Roles the acting admin is allowed to see / manage.
const scope = (actor) => MANAGEABLE[actor.role] || [];

async function loadManaged(actor, id) {
  const target = await User.findById(id);
  if (!target) throw new ApiError(404, 'User not found');
  if (!scope(actor).includes(target.role)) throw new ApiError(403, 'Outside your scope');
  return target;
}

exports.list = wrap(async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
  const filter = { role: { $in: scope(req.user) } };
  if (req.query.role && scope(req.user).includes(req.query.role)) filter.role = req.query.role;
  if (req.query.q) {
    const rx = new RegExp(String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: rx }, { email: rx }];
  }
  const [items, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    User.countDocuments(filter),
  ]);
  res.json({ success: true, data: { items, page, limit, total }, message: 'OK' });
});

exports.create = wrap(async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!scope(req.user).includes(role)) throw new ApiError(403, `You cannot create role "${role}"`);
  const user = await User.create({ name, email, role, passwordHash: await hashPassword(password) });
  res.status(201).json({ success: true, data: { user }, message: 'User created' });
});

exports.get = wrap(async (req, res) => {
  if (String(req.user._id) === req.params.id) {
    return res.json({ success: true, data: { user: req.user }, message: 'OK' });
  }
  const target = await loadManaged(req.user, req.params.id);
  res.json({ success: true, data: { user: target }, message: 'OK' });
});

exports.update = wrap(async (req, res) => {
  const target = await loadManaged(req.user, req.params.id);
  const { name, email, role, isActive, password } = req.body;
  if (role !== undefined) {
    if (!scope(req.user).includes(role)) throw new ApiError(403, `You cannot assign role "${role}"`);
    target.role = role;
    target.module = ROLE_MODULE[role];
  }
  if (name !== undefined) target.name = name;
  if (email !== undefined) target.email = email;
  if (isActive !== undefined) target.isActive = isActive;
  if (password) target.passwordHash = await hashPassword(password);
  await target.save();
  res.json({ success: true, data: { user: target }, message: 'User updated' });
});

exports.remove = wrap(async (req, res) => {
  if (String(req.user._id) === req.params.id) throw new ApiError(400, 'You cannot delete yourself');
  const target = await loadManaged(req.user, req.params.id);
  await target.deleteOne();
  res.json({ success: true, data: null, message: 'User deleted' });
});
