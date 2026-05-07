import React, { useState } from 'react';
import { X, ExternalLink, Calendar, BookOpen } from 'lucide-react';
import { format } from 'date-fns';

function SubmissionModal({ assignment, onClose, onSubmit }) {
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit(assignment._id, content);
  };

  if (!assignment) return null;

  return (
    <div className="modal-overlay" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={onClose}>
      <div className="glass-panel modal-content" style={{ maxWidth: '600px', width: '90%', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{assignment.title}</h2>
            <div style={{ color: 'var(--text-secondary)', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <BookOpen size={16} /> {assignment.course}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--warning-color)' }}>
                <Calendar size={16} /> Due: {format(new Date(assignment.dueDate), 'MMM dd, yyyy hh:mm a')}
              </span>
            </div>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>
          <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Description</h4>
          <p style={{ lineHeight: '1.6' }}>{assignment.description || 'No description provided.'}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ExternalLink size={18} /> Submission Link
            </label>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              Paste a link to your completed work (e.g., Google Drive, GitHub, Notion).
            </p>
            <input 
              type="url" 
              className="form-control" 
              placeholder="https://..." 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="btn" onClick={onClose} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--text-primary)' }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Submit Assignment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SubmissionModal;
