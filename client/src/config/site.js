// Copy for the public website. `status` says honestly what is built and what is still planned.
export const SITE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/demo', label: 'Demo' },
  { to: '/contact', label: 'Contact' },
];

export const SERVICES = [
  {
    slug: 'hr',
    name: 'HR',
    title: 'People management for your team.',
    summary: 'Keeps HR admins, managers and employees in one place, with attendance, leave, performance and payroll planned.',
    roles: ['HR admin', 'Manager', 'Employee'],
    available: ['Role-based sign-in', 'HR admins manage managers and employees', 'Module dashboard'],
    planned: ['Employee records', 'Attendance and leave', 'Performance reviews', 'Payroll'],
  },
  {
    slug: 'college',
    name: 'College',
    title: 'Run your campus from one screen.',
    summary: 'Gives college admins, faculty and students a shared campus space, with courses, attendance and results planned.',
    roles: ['College admin', 'Faculty', 'Student'],
    available: ['Role-based sign-in', 'College admins manage faculty and students', 'Module dashboard'],
    planned: ['Courses and classes', 'Student attendance', 'Marks and results'],
  },
  {
    slug: 'freshers',
    name: 'Freshers',
    title: 'Help freshers get career ready.',
    summary: 'Brings freshers and recruiters together, with interview practice, job listings and applicant tracking planned.',
    roles: ['Fresher', 'Recruiter'],
    available: ['Role-based sign-in', 'Self-registration', 'Module dashboard'],
    planned: ['Profiles and resumes', 'Jobs and applicant tracking', 'Interview prep', 'Mock interviews'],
  },
];

// What each role is for. Features not built yet are worded as "will".
export const ROLE_GUIDE = [
  ['HR admin', 'Creates and manages accounts for managers and employees, so the right people have the right access.'],
  ['Manager', 'Will see the team at a glance: who is in, who is on leave and how work is going.'],
  ['Employee', 'Will check attendance, request leave and view pay details without chasing anyone.'],
  ['College admin', 'Creates and manages accounts for faculty and students across the college.'],
  ['Faculty', 'Will organise courses, take class attendance and enter marks in one place.'],
  ['Student', 'Will follow courses, keep an eye on attendance and check results.'],
  ['Fresher', 'Will practise with mock interviews, then apply for jobs when ready.'],
  ['Recruiter', 'Will post openings and follow each applicant from first application onward.'],
];

export const ROADMAP = [
  ['Phases 1–2', 'Built', 'Secure sign-in, role-based access, user management, this website and a dashboard for each module.'],
  ['Phases 3–5', 'Planned', 'The day-to-day tools in each module, from leave and results to job applications.'],
];

export const FAQS = [
  ['Who can create an account?', 'Employees, students, freshers and recruiters can register themselves.'],
  ['How do admin and staff accounts work?', 'Admins create them. An HR admin manages managers and employees, and a college admin manages faculty and students.'],
  ['What can I use today?', 'Sign-in, role-based dashboards and user management for admins. Module tools are still being built.'],
  ['Can I try it without signing up?', 'Yes. Open the Demo page and pick a sample role.'],
];
