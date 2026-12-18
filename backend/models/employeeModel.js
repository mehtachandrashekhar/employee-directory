const mongoose = require('mongoose');
const departments = require('../constants/departments');

const employeeSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 80,
  },
  surname: {
    type: String,
    required: true,
    trim: true,
    maxlength: 80,
  },
  department: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
    enum: departments,
    index: true,
  },
}, {
  timestamps: true,
});

const Employee = mongoose.model('Employee', employeeSchema);

module.exports = Employee;
