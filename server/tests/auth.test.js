// Run with: npm test  (node:test + supertest, in-memory MongoDB; first run downloads a mongod binary)
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const mongoose = require('mongoose');

process.env.JWT_SECRET = 'test-secret';
process.env.NODE_ENV = 'test';
process.env.MONGOMS_VERSION = process.env.MONGOMS_VERSION || '7.0.14';
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const User = require('../src/models/User');
const { hashPassword } = require('../src/services/authService');

let mongod;
before(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  await User.create({ name: 'HR', email: 'hr@t.io', role: 'hr_admin', passwordHash: await hashPassword('password1') });
});
after(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

const login = async (email, password = 'password1') =>
  (await request(app).post('/api/auth/login').send({ email, password })).body.data?.token;
const get = (path, token) => request(app).get(path).set('Authorization', `Bearer ${token}`);

test('register rejects privileged roles', async () => {
  const res = await request(app).post('/api/auth/register').send({ name: 'X', email: 'x@t.io', password: 'password1', role: 'superadmin' });
  assert.equal(res.status, 400);
});

test('register, login and /me', async () => {
  const reg = await request(app).post('/api/auth/register').send({ name: 'Stu', email: 'stu@t.io', password: 'password1', role: 'student' });
  assert.equal(reg.status, 201);
  assert.equal(reg.body.data.user.module, 'college');
  assert.equal(reg.body.data.user.passwordHash, undefined);
  const me = await get('/api/auth/me', await login('stu@t.io'));
  assert.equal(me.body.data.user.email, 'stu@t.io');
});

test('duplicate email is 409', async () => {
  const res = await request(app).post('/api/auth/register').send({ name: 'Stu', email: 'stu@t.io', password: 'password1', role: 'student' });
  assert.equal(res.status, 409);
});

test('bad password and missing token give 401', async () => {
  assert.equal((await request(app).post('/api/auth/login').send({ email: 'hr@t.io', password: 'nope' })).status, 401);
  assert.equal((await request(app).get('/api/users')).status, 401);
  assert.equal((await get('/api/users', 'garbage')).status, 401);
});

test('role guard: student 403; hr_admin scoped to hr roles', async () => {
  assert.equal((await get('/api/users', await login('stu@t.io'))).status, 403);
  const hr = await login('hr@t.io');
  const list = await get('/api/users', hr);
  assert.equal(list.status, 200);
  assert.ok(list.body.data.items.every((u) => ['manager', 'employee'].includes(u.role)));
  const bad = await request(app).post('/api/users').set('Authorization', `Bearer ${hr}`).send({ name: 'F', email: 'f@t.io', password: 'password1', role: 'faculty' });
  assert.equal(bad.status, 403);
  const ok = await request(app).post('/api/users').set('Authorization', `Bearer ${hr}`).send({ name: 'E', email: 'e@t.io', password: 'password1', role: 'employee' });
  assert.equal(ok.status, 201);
});

test('contact form saves valid messages and rejects short ones', async () => {
  const send = (message) => request(app).post('/api/contact').send({ name: 'V', email: 'v@t.io', message });
  assert.equal((await send('hi')).status, 400);
  assert.equal((await send('Please tell me more.')).status, 201);
  assert.equal(await mongoose.connection.collection('contactmessages').countDocuments(), 1);
});
