import React, { useEffect, useState } from 'react';
import { createEmployee, updateEmployee } from '../services/api';

const departments = ['General Dentistry', 'Pediatric Dentistry', 'Restorative Dentistry', 'Surgery', 'Orthodontics'];
export default function EmployeeForm({ employee, onSaved, onCancel }) {
  const [form, setForm] = useState({ name: '', surname: '', department: departments[0] });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  useEffect(() => { setForm(employee ? { name: employee.name, surname: employee.surname, department: employee.department } : { name: '', surname: '', department: departments[0] }); setError(''); }, [employee]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setSaving(true); setError('');
    try { if (employee) await updateEmployee(employee._id, form); else await createEmployee(form); await onSaved(); }
    catch (err) { setError(err.message); } finally { setSaving(false); }
  };
  return <form className="employee-form" onSubmit={submit}>
    <label>First name<input name="name" value={form.name} onChange={change} placeholder="e.g. Alex" required maxLength="80" /></label>
    <label>Last name<input name="surname" value={form.surname} onChange={change} placeholder="e.g. Morgan" required maxLength="80" /></label>
    <label>Department<select name="department" value={form.department} onChange={change} required>{departments.map((dept) => <option key={dept}>{dept}</option>)}</select></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="form-actions"><button className="primary-button" disabled={saving}>{saving ? 'Saving…' : employee ? 'Save changes' : 'Add team member'}</button>{employee && <button type="button" className="secondary-button" onClick={onCancel}>Cancel</button>}</div>
  </form>;
}
