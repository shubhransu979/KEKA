const mongoose = require('mongoose');
const { ROLES, ROLE_MODULE } = require('../config/roles');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, required: true },
    module: { type: String, enum: ['all', 'hr', 'college', 'freshers'] },
    isActive: { type: Boolean, default: true },
    avatarUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

userSchema.pre('validate', function setModule() {
  this.module = ROLE_MODULE[this.role];
});

userSchema.methods.toJSON = function toJSON() {
  const obj = this.toObject();
  delete obj.passwordHash;
  delete obj.__v;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
