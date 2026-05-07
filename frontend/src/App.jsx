import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Plus, LogOut } from 'lucide-react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import AssignmentList from './components/AssignmentList';
import AssignmentForm from './components/AssignmentForm';
import SubmissionModal from './components/SubmissionModal';
import SubmissionsListModal from './components/SubmissionsListModal';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import PrivateRoute from './components/PrivateRoute';

const API_URL = 'http://localhost:5000/api/assignments';

function Dashboard() {
  const [assignments, setAssignments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [selectedSubmissionAssignment, setSelectedSubmissionAssignment] = useState(null);
  const [viewingSubmissionsFor, setViewingSubmissionsFor] = useState(null);
  const [submittedAssignmentIds, setSubmittedAssignmentIds] = useState([]);
  
  const { token, logout, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchAssignments = async () => {
    try {
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAssignments(res.data);

      if (user?.role === 'student') {
        const subRes = await axios.get('http://localhost:5000/api/submissions/student/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const ids = subRes.data.map(sub => sub.assignment._id || sub.assignment);
        setSubmittedAssignmentIds(ids);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, [token]);

  const handleCreateMenuOpen = () => {
    setEditingAssignment(null);
    setIsModalOpen(true);
  };

  const handleEditMenuOpen = (assignment) => {
    setEditingAssignment(assignment);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingAssignment(null);
  };

  const handleSave = async (data) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      if (editingAssignment) {
        await axios.put(`${API_URL}/${editingAssignment._id}`, data, config);
      } else {
        await axios.post(API_URL, data, config);
      }
      fetchAssignments();
      closeModal();
    } catch (error) {
      console.error('Error saving assignment:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      if (confirm('Are you sure you want to delete this assignment?')) {
        await axios.delete(`${API_URL}/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchAssignments();
      }
    } catch (error) {
      console.error('Error deleting assignment:', error);
    }
  };

  const handleSubmissionSubmit = async (assignmentId, content) => {
    try {
      await axios.post('http://localhost:5000/api/submissions', 
        { assignmentId, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSelectedSubmissionAssignment(null);
      setSubmittedAssignmentIds(prev => [...prev, assignmentId]);
      alert('Assignment submitted successfully!');
    } catch (error) {
      console.error('Error submitting assignment:', error);
      alert('Failed to submit assignment.');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  }

  return (
    <div className="container">
      <header className="header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className={user?.role === 'teacher' ? 'text-gradient-teacher' : ''}>
            {user?.role === 'teacher' ? 'Teacher Dashboard' : 'Student Dashboard'}
          </h1>
          <div style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span>Welcome, {user?.email}</span>
            <span className={`badge ${user?.role === 'teacher' ? 'badge-status-InProgress' : 'badge-priority-Low'}`}>
              {user?.role === 'teacher' ? 'Teacher Mode' : 'Student Mode'}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {user?.role === 'teacher' && (
            <button className="btn btn-primary" onClick={handleCreateMenuOpen}>
              <Plus size={18} /> Add Assignment
            </button>
          )}
          <button className="btn btn-danger" onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>
      
      <main>
        <AssignmentList 
          assignments={assignments} 
          userRole={user?.role}
          onEdit={handleEditMenuOpen}
          onDelete={handleDelete}
          onSelect={setSelectedSubmissionAssignment}
          onViewSubmissions={setViewingSubmissionsFor}
          submittedAssignmentIds={submittedAssignmentIds}
        />
      </main>

      {isModalOpen && (
        <AssignmentForm 
          assignment={editingAssignment} 
          onSave={handleSave} 
          onClose={closeModal} 
        />
      )}

      {selectedSubmissionAssignment && (
        <SubmissionModal
          assignment={selectedSubmissionAssignment}
          onClose={() => setSelectedSubmissionAssignment(null)}
          onSubmit={handleSubmissionSubmit}
        />
      )}

      {viewingSubmissionsFor && (
        <SubmissionsListModal
          assignment={viewingSubmissionsFor}
          onClose={() => setViewingSubmissionsFor(null)}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<PrivateRoute />}>
         <Route path="/" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}

export default App;
