import React, { useState } from 'react';
import { deleteEmployee } from '../services/api';

export default function EmployeeList({ employees, refreshEmployees, onEdit }) {
  const [error, setError] = useState('');
  const remove = async (id) => {
    if (!window.confirm('Delete this team member? This cannot be undone.')) return;
    setError('');
    try { await deleteEmployee(id); await refreshEmployees(); } catch (err) { setError(err.message); }
  };
  if (!employees.length) return <div className="empty-state">{error && <p className="form-error">{error}</p>}<div className="empty-icon">◎</div><h3>No team members here yet</h3><p>Add a team member or choose another department.</p></div>;
  return <>{error && <p className="form-error" role="alert">{error}</p>}<div className="employee-grid">{employees.map((emp) => <article className="employee-card" key={emp._id}><div className="avatar">{`${emp.name?.[0] || ''}${emp.surname?.[0] || ''}`.toUpperCase()}</div><div className="employee-info"><h3>{emp.name} {emp.surname}</h3><p>{emp.department}</p></div><div className="card-actions"><button className="icon-button" aria-label={`Edit ${emp.name} ${emp.surname}`} onClick={() => onEdit(emp)}>Edit</button><button className="icon-button delete-button" aria-label={`Delete ${emp.name} ${emp.surname}`} onClick={() => remove(emp._id)}>Delete</button></div></article>)}</div></>;
}
