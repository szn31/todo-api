// Run with: npm test   (uses the database in your .env file)
require('dotenv').config({ quiet: true });
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');
const mongoose = require('mongoose');
const connectDatabase = require('../src/config/database');

let server;
let base;
let id;
const missing = '000000000000000000000000';

before(async () => {
  await connectDatabase();
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  base = `http://localhost:${server.address().port}/api/tasks`;
});

after(async () => {
  server.close();
  await mongoose.disconnect();
});

async function call(method, path = '', body) {
  const res = await fetch(base + path, {
    method,
    headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null };
}

test('POST creates a task, trims the title and sets defaults', async () => {
  const res = await call('POST', '', { title: '  Test task  ' });
  assert.equal(res.status, 201);
  assert.equal(res.body.title, 'Test task');
  assert.equal(res.body.isCompleted, false);
  assert.ok(res.body.id && res.body.createdAt && res.body.updatedAt);
  id = res.body.id;
});

test('POST rejects invalid payloads with 400', async () => {
  const bad = [
    {}, { title: '   ' }, { title: 123 }, { title: null }, { title: 'a'.repeat(101) },
    { title: 'x', isCompleted: 'yes' }, { title: 'x', dueDate: 'tomorrow' },
    { title: 'x', dueDate: '2026-02-30' }, { title: 'x', description: 5 },
    { title: 'x', id: missing }, { title: 'x\u0000' }, [], '{broken',
  ];
  for (const body of bad) {
    const res = await call('POST', '', body);
    assert.equal(res.status, 400, JSON.stringify(body));
  }
  assert.equal((await call('POST')).status, 400); // no body at all
});

test('POST accepts a title of exactly 100 characters', async () => {
  const res = await call('POST', '', { title: 'a'.repeat(100), dueDate: '2028-02-29' });
  assert.equal(res.status, 201);
  assert.equal((await call('DELETE', `/${res.body.id}`)).status, 204);
});

test('GET returns all tasks and supports the completed filter', async () => {
  const all = await call('GET');
  assert.equal(all.status, 200);
  assert.ok(all.body.some((t) => t.id === id));

  const done = await call('GET', '?completed=true');
  assert.ok(done.body.every((t) => t.isCompleted === true));
  const open = await call('GET', '?completed=false');
  assert.ok(open.body.some((t) => t.id === id));
  assert.equal((await call('GET', '?completed=abc')).status, 400);
});

test('GET one returns 200, or 404 for unknown and malformed IDs', async () => {
  assert.equal((await call('GET', `/${id}`)).status, 200);
  assert.equal((await call('GET', `/${missing}`)).status, 404);
  assert.equal((await call('GET', '/123')).status, 404);
});

test('PATCH changes only the fields sent', async () => {
  const res = await call('PATCH', `/${id}`, { isCompleted: true });
  assert.equal(res.status, 200);
  assert.equal(res.body.isCompleted, true);
  assert.equal(res.body.title, 'Test task');
  assert.equal((await call('PATCH', `/${id}`, {})).status, 400);
  assert.equal((await call('PATCH', `/${id}`, { title: '' })).status, 400);
  assert.equal((await call('PATCH', `/${missing}`, { title: 'x' })).status, 404);
});

test('PUT replaces the task', async () => {
  const res = await call('PUT', `/${id}`, { title: 'Replaced' });
  assert.equal(res.status, 200);
  assert.equal(res.body.title, 'Replaced');
  assert.equal(res.body.isCompleted, false);
  assert.equal((await call('PUT', `/${id}`, { isCompleted: true })).status, 400);
  assert.equal((await call('PUT', `/${missing}`, { title: 'x' })).status, 404);
});

test('DELETE returns 204, then 404', async () => {
  assert.equal((await call('DELETE', `/${id}`)).status, 204);
  assert.equal((await call('GET', `/${id}`)).status, 404);
  assert.equal((await call('DELETE', `/${id}`)).status, 404);
});

test('unknown routes return a JSON 404', async () => {
  const res = await call('GET', '/a/b/c');
  assert.equal(res.status, 404);
  assert.ok(res.body.error);
});
