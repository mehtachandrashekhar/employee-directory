const mongoose = require('mongoose');
const Employee = require('../models/employeeModel');
const departments = require('../constants/departments');

const validateFields = (body) => {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const surname = typeof body.surname === 'string' ? body.surname.trim() : '';
  const department = typeof body.department === 'string' ? body.department.trim() : '';
  if (!name || !surname || !department) return { error: 'Name, surname, and department are required.' };
  if (name.length > 80 || surname.length > 80 || department.length > 100) return { error: 'Name and surname must be 80 characters or fewer; department must be 100 characters or fewer.' };
  if (!departments.includes(department)) return { error: 'Choose a valid department.' };
  return { name, surname, department };
};
const getAllEmployees = async (req, res, next) => {
  try { res.json(await Employee.find().sort({ surname: 1, name: 1 })); } catch (err) { next(err); }
};
const createEmployee = async (req, res, next) => {
  const fields = validateFields(req.body || {});
  if (fields.error) return res.status(400).json({ message: fields.error });
  try { res.status(201).json(await Employee.create(fields)); } catch (err) { next(err); }
};
const updateEmployee = async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'Invalid employee ID.' });
  const fields = validateFields(req.body || {});
  if (fields.error) return res.status(400).json({ message: fields.error });
  try {
    const employee = await Employee.findByIdAndUpdate(id, fields, { new: true, runValidators: true });
    if (!employee) return res.status(404).json({ message: 'Employee not found.' });
    res.json(employee);
  } catch (err) { next(err); }
};
const deleteEmployee = async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'Invalid employee ID.' });
  try {
    const employee = await Employee.findByIdAndDelete(id);
    if (!employee) return res.status(404).json({ message: 'Employee not found.' });
    res.json({ message: 'Employee removed.' });
  } catch (err) { next(err); }
};
module.exports = { validateFields, getAllEmployees, createEmployee, updateEmployee, deleteEmployee };
