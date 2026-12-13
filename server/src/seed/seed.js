require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const { hashPassword } = require('../services/authService');

const PASSWORD = 'Demo@1234';
const demo = [
  ['Sara Admin', 'superadmin@peka.demo', 'superadmin'],
  ['Hari HR', 'hr@peka.demo', 'hr_admin'],
  ['Mira Manager', 'manager@peka.demo', 'manager'],
  ['Eli Employee', 'employee@peka.demo', 'employee'],
  ['Carl College', 'college@peka.demo', 'college_admin'],
  ['Fay Faculty', 'faculty@peka.demo', 'faculty'],
  ['Stu Student', 'student@peka.demo', 'student'],
  ['Fred Fresher', 'fresher@peka.demo', 'fresher'],
  ['Rae Recruiter', 'recruiter@peka.demo', 'recruiter'],
];

async function seed() {
  await connectDB();
  const passwordHash = await hashPassword(PASSWORD);
  for (const [name, email, role] of demo) {
    await User.findOneAndUpdate(
      { email },
      { name, email, role, passwordHash, isActive: true },
      { upsert: true, setDefaultsOnInsert: true, runValidators: true, context: 'query' }
    );
  }
  // upsert skips the pre-validate hook, so set module explicitly
  const { ROLE_MODULE } = require('../config/roles');
  for (const [, email, role] of demo) await User.updateOne({ email }, { module: ROLE_MODULE[role] });
  console.log(`Seeded ${demo.length} demo users. Password for all: ${PASSWORD}`);
  process.exit(0);
}

seed().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
