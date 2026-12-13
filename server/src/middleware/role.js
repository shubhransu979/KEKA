const { ApiError } = require('./error');

// role('hr_admin', 'superadmin') -> 403 unless the user has one of the roles.
module.exports = (...allowed) => (req, _res, next) => {
  if (!req.user || !allowed.includes(req.user.role)) {
    return next(new ApiError(403, 'You do not have permission to do this'));
  }
  next();
};
