const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { ApiError } = require('../middleware/error');

const signToken = (user) =>
  jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });

const hashPassword = (password) => bcrypt.hash(password, 10);

async function createUser({ name, email, password, role }) {
  return User.create({ name, email, role, passwordHash: await hashPassword(password) });
}

async function login(email, password) {
  const user = await User.findOne({ email }).select('+passwordHash');
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) throw new ApiError(401, 'Invalid email or password');
  if (!user.isActive) throw new ApiError(403, 'This account is disabled');
  return { token: signToken(user), user };
}

module.exports = { signToken, hashPassword, createUser, login };
