const { test } = require('node:test');
const assert = require('node:assert/strict');
const server = require('../src/server');

test('GET / returns the welcome message', async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.match(body.message, /Node.js CI\/CD practice/);
  await new Promise((resolve, reject) => server.close((err) => err ? reject(err) : resolve()));
});

test('GET /health returns healthy status', async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, 'healthy');
  await new Promise((resolve, reject) => server.close((err) => err ? reject(err) : resolve()));
});
