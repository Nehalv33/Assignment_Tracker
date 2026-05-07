import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

function AssignmentForm({ assignment, onSave, onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    course: '',
    description: '',
    dueDate: new Date().toISOString().slice(0, 16),
    priority: 'Medium',
    status: 'Pending'
  });

  useEffect(() => {
    if (assignment) {
      setFormData({
        title: assignment.title,
        course: assignment.course,
        description: assignment.description || '',
        dueDate: new Date(assignment.dueDate).toISOString().slice(0, 16),
        priority: assignment.priority,
        status: assignment.status
      });
    }
  }, [assignment]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" style={{ padding: '2rem' }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', color: '#fff' }}>
            {assignment ? 'Edit Assignment' : 'New Assignment'}
          </h2>
          <button className="btn-icon" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              name="title" 
              className="form-control" 
              value={formData.title} 
              onChange={handleChange} 
              required 
              placeholder="e.g. Midterm Essay"
            />
          </div>

          <div className="form-group">
            <label>Course Name</label>
            <input 
              type="text" 
              name="course" 
              className="form-control" 
              value={formData.course} 
              onChange={handleChange} 
              required 
              placeholder="e.g. History 101"
            />
          </div>

          <div className="form-group">
            <label>Description (Optional)</label>
            <textarea 
              name="description" 
              className="form-control" 
              value={formData.description} 
              onChange={handleChange} 
              rows="3"
            ></textarea>
          </div>

          <div className="form-group">
            <label>Due Date</label>
            <input 
              type="datetime-local" 
              name="dueDate" 
              className="form-control" 
              value={formData.dueDate} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Priority</label>
              <select 
                name="priority" 
                className="form-control" 
                value={formData.priority} 
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Status</label>
              <select 
                name="status" 
                className="form-control" 
                value={formData.status} 
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="btn" style={{ background: 'transparent', color: 'var(--text-primary)' }} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {assignment ? 'Save Changes' : 'Create Assignment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AssignmentForm;
