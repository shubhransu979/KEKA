const authService = require('../services/authService');

const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

exports.register = wrap(async (req, res) => {
  const user = await authService.createUser(req.body);
  res.status(201).json({
    success: true,
    data: { token: authService.signToken(user), user },
    message: 'Registered',
  });
});

exports.login = wrap(async (req, res) => {
  const { token, user } = await authService.login(req.body.email, req.body.password);
  res.json({ success: true, data: { token, user }, message: 'Logged in' });
});

exports.me = (req, res) => res.json({ success: true, data: { user: req.user }, message: 'OK' });
