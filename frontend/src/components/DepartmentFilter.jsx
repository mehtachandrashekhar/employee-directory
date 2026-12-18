import React from 'react';

const departments = ['All', 'General Dentistry', 'Pediatric Dentistry', 'Restorative Dentistry', 'Surgery', 'Orthodontics'];
export default function DepartmentFilter({ value, onFilter }) {
  return <label className="filter-label">Department<select value={value} onChange={(e) => onFilter(e.target.value)}>{departments.map((dept) => <option key={dept}>{dept}</option>)}</select></label>;
}
