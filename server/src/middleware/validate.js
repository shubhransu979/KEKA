const { validationResult } = require('express-validator');
const { ApiError } = require('./error');

module.exports = (req, _res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();
  const msg = result.array().map((e) => `${e.path}: ${e.msg}`).join('; ');
  next(new ApiError(400, msg));
};
