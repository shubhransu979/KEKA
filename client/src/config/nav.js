export const MODULES = { hr: 'HR', college: 'College', freshers: 'Freshers' };

export const ADMIN_ROLES = ['superadmin', 'hr_admin', 'college_admin'];

// Phase 3-5 pages get added here as each module is built.
export function navFor(role, module) {
  const items = [{ to: `/${module}`, label: 'Dashboard' }];
  if (ADMIN_ROLES.includes(role)) items.push({ to: '/users', label: 'Users' });
  return items;
}

export const homeFor = (user, activeModule) => `/${user.module === 'all' ? activeModule || 'hr' : user.module}`;
