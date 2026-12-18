const test = require('node:test');
const assert = require('node:assert/strict');
const Employee = require('../models/employeeModel');
const { validateFields } = require('../contorollers/employeeController');
const departments = require('../constants/departments');

test('employee schema trims names and accepts a supported department', async () => {
  const employee = new Employee({ name: '  Alex ', surname: ' Morgan  ', department: departments[0] });
  await employee.validate();
  assert.equal(employee.name, 'Alex');
  assert.equal(employee.surname, 'Morgan');
});

test('employee schema rejects missing, overlong, and unsupported values', async () => {
  const employee = new Employee({ name: 'A'.repeat(81), surname: 'Morgan', department: 'Unknown' });
  await assert.rejects(employee.validate(), (error) => {
    assert.ok(error.errors.name);
    assert.ok(error.errors.department);
    return true;
  });
});

test('request validation trims input and rejects unsupported departments', () => {
  assert.deepEqual(validateFields({ name: ' Alex ', surname: 'Morgan ', department: departments[0] }), {
    name: 'Alex',
    surname: 'Morgan',
    department: departments[0],
  });
  assert.equal(validateFields({ name: 'Alex', surname: 'Morgan', department: 'Unknown' }).error, 'Choose a valid department.');
});
