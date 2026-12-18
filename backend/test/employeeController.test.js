const test = require('node:test');
const assert = require('node:assert/strict');
const { createEmployee, updateEmployee, deleteEmployee } = require('../contorollers/employeeController');

function response() {
  return {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

test('create rejects invalid departments before touching the database', async () => {
  const res = response();
  await createEmployee({ body: { name: 'Alex', surname: 'Morgan', department: 'Unknown' } }, res, assert.fail);
  assert.equal(res.statusCode, 400);
  assert.equal(res.body.message, 'Choose a valid department.');
});

test('update and delete reject malformed IDs', async () => {
  const updateRes = response();
  const deleteRes = response();
  await updateEmployee({ params: { id: 'bad-id' }, body: {} }, updateRes, assert.fail);
  await deleteEmployee({ params: { id: 'bad-id' } }, deleteRes, assert.fail);
  assert.equal(updateRes.statusCode, 400);
  assert.equal(deleteRes.statusCode, 400);
});
