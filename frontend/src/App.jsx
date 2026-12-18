import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './App.css';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import DepartmentFilter from './components/DepartmentFilter';
import { getEmployees } from './services/api';

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [department, setDepartment] = useState('All');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const refreshEmployees = useCallback(async () => {
    setError('');
    try { setEmployees(await getEmployees()); } catch (err) { setError(err.message || 'Could not load employees.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { refreshEmployees(); }, [refreshEmployees]);
  const visible = useMemo(() => department === 'All' ? employees : employees.filter((emp) => emp.department === department), [employees, department]);
  return <main className="app-shell">
    <header className="hero"><div className="hero-mark">AP</div><div><p className="eyebrow">APOLLONIA DENTAL PRACTICE</p><h1>Team directory</h1><p className="subtitle">Manage your people and keep every department in sync.</p></div><div className="team-count"><strong>{employees.length}</strong><span>team members</span></div></header>
    {error && <div className="notice error" role="alert">{error}<button className="text-button" onClick={refreshEmployees}>Try again</button></div>}
    <section className="workspace"><aside className="form-panel"><div className="section-heading"><div><p className="eyebrow">{editing ? 'UPDATE RECORD' : 'NEW RECORD'}</p><h2>{editing ? 'Edit team member' : 'Add a team member'}</h2></div></div><EmployeeForm employee={editing} onCancel={() => setEditing(null)} onSaved={async () => { setEditing(null); await refreshEmployees(); }} /></aside>
    <section className="directory"><div className="directory-head"><div><p className="eyebrow">PEOPLE</p><h2>Our team <span className="count-pill">{visible.length}</span></h2></div><DepartmentFilter value={department} onFilter={setDepartment} /></div>
    {loading ? <div className="empty-state">Loading team members…</div> : <EmployeeList employees={visible} refreshEmployees={refreshEmployees} onEdit={setEditing} />}</section></section>
    <footer>Apollonia Dental Practice <span>·</span> Employee management</footer>
  </main>;
}
