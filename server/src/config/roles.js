// Role -> module mapping. superadmin spans all modules.
const ROLE_MODULE = {
  superadmin: 'all',
  hr_admin: 'hr',
  manager: 'hr',
  employee: 'hr',
  college_admin: 'college',
  faculty: 'college',
  student: 'college',
  fresher: 'freshers',
  recruiter: 'freshers',
};

const ROLES = Object.keys(ROLE_MODULE);

// Roles a person may self-register as (no privileged accounts).
const PUBLIC_ROLES = ['employee', 'student', 'fresher', 'recruiter'];

// Roles each admin may create / manage through /users.
const MANAGEABLE = {
  superadmin: ROLES,
  hr_admin: ['manager', 'employee'],
  college_admin: ['faculty', 'student'],
};

module.exports = { ROLE_MODULE, ROLES, PUBLIC_ROLES, MANAGEABLE };
