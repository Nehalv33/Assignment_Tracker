const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');
const auth = require('../middleware/auth');

// Get assignments (Students see all, Teachers see only their own)
router.get('/', auth, async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'teacher') {
      query = { user: req.user.id };
    }
    const assignments = await Assignment.find(query).sort({ dueDate: 1 });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get a specific assignment
router.get('/:id', auth, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ message: 'Assignment not found' });
    res.json(assignment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create an assignment (Teachers Only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ msg: 'Access Denied: Only teachers can create assignments' });
  }

  const assignment = new Assignment({
    title: req.body.title,
    course: req.body.course,
    description: req.body.description,
    dueDate: req.body.dueDate,
    priority: req.body.priority,
    status: req.body.status,
    user: req.user.id
  });

  try {
    const newAssignment = await assignment.save();
    res.status(201).json(newAssignment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update an assignment (Teachers Only)
router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ msg: 'Access Denied: Only teachers can edit assignments' });
  }

  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ message: 'Assignment not found' });

    // Make sure the teacher who created it is the one editing it (optional, but good practice)
    if (assignment.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized to edit this assignment' });
    }

    if (req.body.title != null) assignment.title = req.body.title;
    if (req.body.course != null) assignment.course = req.body.course;
    if (req.body.description != null) assignment.description = req.body.description;
    if (req.body.dueDate != null) assignment.dueDate = req.body.dueDate;
    if (req.body.priority != null) assignment.priority = req.body.priority;
    if (req.body.status != null) assignment.status = req.body.status;

    const updatedAssignment = await assignment.save();
    res.json(updatedAssignment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete an assignment (Teachers Only)
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ msg: 'Access Denied: Only teachers can delete assignments' });
  }

  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ message: 'Assignment not found' });

    if (assignment.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized to delete this assignment' });
    }

    await assignment.deleteOne();
    res.json({ message: 'Assignment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
