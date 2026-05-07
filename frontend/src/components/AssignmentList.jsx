import React, { useState } from 'react';
import AssignmentCard from './AssignmentCard';

function AssignmentList({ assignments, userRole, onEdit, onDelete, onSelect, onViewSubmissions, submittedAssignmentIds = [] }) {
  const [filter, setFilter] = useState('All');
  const [sortBy, setSortBy] = useState('dueDate');

  const filteredAssignments = assignments.filter((a) => {
    if (filter === 'All') return true;
    return a.status === filter;
  });

  const sortedAssignments = [...filteredAssignments].sort((a, b) => {
    if (sortBy === 'dueDate') {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    if (sortBy === 'priority') {
      const priorityWeights = { High: 3, Medium: 2, Low: 1 };
      return priorityWeights[b.priority] - priorityWeights[a.priority];
    }
    return 0;
  });

  return (
    <div>
      <div className="filters">
        <select 
          className="form-control" 
          style={{ width: 'auto' }} 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <select 
          className="form-control" 
          style={{ width: 'auto' }} 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="dueDate">Sort by Due Date</option>
          <option value="priority">Sort by Priority</option>
        </select>
      </div>

      {sortedAssignments.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <p>No assignments found. Enjoy your free time!</p>
        </div>
      ) : (
        <div className="cards-grid">
          {sortedAssignments.map((assignment) => (
            <AssignmentCard 
              key={assignment._id} 
              assignment={assignment} 
              userRole={userRole}
              onEdit={() => onEdit(assignment)}
              onDelete={() => onDelete(assignment._id)}
              onSelect={onSelect}
              onViewSubmissions={onViewSubmissions}
              isSubmitted={submittedAssignmentIds.includes(assignment._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default AssignmentList;
