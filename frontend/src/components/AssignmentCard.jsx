import React from 'react';
import { Edit2, Trash2, Calendar, BookOpen, AlertCircle, Users } from 'lucide-react';
import { format, isPast, isToday } from 'date-fns';

function AssignmentCard({ assignment, userRole, onEdit, onDelete, onSelect, onViewSubmissions, isSubmitted }) {
  const isOverdue = isPast(new Date(assignment.dueDate)) && assignment.status !== 'Completed';
  
  return (
    <div className={`glass-panel assignment-card ${isOverdue ? 'border-danger' : ''}`}>
      {userRole === 'teacher' && (
        <div className="card-actions">
          <button className="btn-icon" onClick={() => onViewSubmissions(assignment)} title="View Submissions" style={{ color: 'var(--accent-color)' }}>
            <Users size={16} />
          </button>
          <button className="btn-icon" onClick={onEdit} title="Edit">
            <Edit2 size={16} />
          </button>
          <button className="btn-icon" onClick={onDelete} title="Delete" style={{ color: 'var(--danger-color)' }}>
            <Trash2 size={16} />
          </button>
        </div>
      )}

      <div className="card-header">
        <div>
          <h3 className="card-title">{assignment.title}</h3>
          <div className="card-course">
            <BookOpen size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            {assignment.course}
          </div>
        </div>
      </div>
      
      {assignment.description && (
        <p className="card-desc">{assignment.description}</p>
      )}

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <span className={`badge badge-priority-${assignment.priority.replace(' ', '')}`}>
          {assignment.priority} Priority
        </span>
        <span className={`badge badge-status-${assignment.status.replace(' ', '')}`}>
          {assignment.status}
        </span>
      </div>

      <div className="card-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="due-date" style={{ color: isOverdue ? 'var(--danger-color)' : isToday(new Date(assignment.dueDate)) ? 'var(--warning-color)' : 'var(--text-primary)' }}>
          <Calendar size={14} />
          {format(new Date(assignment.dueDate), 'MMM dd, yyyy - hh:mm a')}
          {isOverdue && <AlertCircle size={14} style={{ marginLeft: '4px' }} title="Overdue" />}
        </div>
        {userRole === 'student' && (
          isSubmitted ? (
            <button 
              className="btn" 
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', background: 'rgba(46, 160, 67, 0.1)', color: 'var(--success-color)', border: '1px solid rgba(46,160,67,0.2)', cursor: 'default' }}
              disabled
            >
              ✅ Submitted
            </button>
          ) : (
            <button 
              className="btn btn-primary" 
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
              onClick={() => onSelect(assignment)}
            >
              Submit
            </button>
          )
        )}
      </div>
    </div>
  );
}

export default AssignmentCard;
