const express = require('express');
const router = express.Router();
const Submission = require('../models/Submission');
const Assignment = require('../models/Assignment');
const auth = require('../middleware/auth');

// @route   POST /api/submissions
// @desc    Submit an assignment (Students Only)
// @access  Private
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ msg: 'Access Denied: Only students can submit assignments' });
  }

  try {
    const { assignmentId, content } = req.body;

    // Check if assignment exists
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ msg: 'Assignment not found' });
    }

    // Check if user already submitted
    let existingSubmission = await Submission.findOne({ 
      assignment: assignmentId, 
      student: req.user.id 
    });

    if (existingSubmission) {
      // Update existing submission
      existingSubmission.content = content;
      await existingSubmission.save();
      return res.json(existingSubmission);
    }

    // Create new submission
    const newSubmission = new Submission({
      assignment: assignmentId,
      student: req.user.id,
      content
    });

    const savedSubmission = await newSubmission.save();
    res.status(201).json(savedSubmission);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/submissions/:assignmentId
// @desc    Get all submissions for a specific assignment (Teachers Only)
// @access  Private
router.get('/:assignmentId', auth, async (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ msg: 'Access Denied: Only teachers can view all submissions' });
  }

  try {
    // Make sure assignment belongs to teacher
    const assignment = await Assignment.findById(req.params.assignmentId);
    if (!assignment) {
      return res.status(404).json({ msg: 'Assignment not found' });
    }
    
    if (assignment.user.toString() !== req.user.id) {
       return res.status(401).json({ msg: 'Not authorized to view these submissions' });
    }

    // Find submissions and populate student details
    const submissions = await Submission.find({ assignment: req.params.assignmentId })
      .populate('student', ['email'])
      .sort({ createdAt: -1 });

    res.json(submissions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/submissions/student/me
// @desc    Get all submissions by the logged-in student
// @access  Private
router.get('/student/me', auth, async (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ msg: 'Access Denied: Only students can view their submission history' });
  }

  try {
    const submissions = await Submission.find({ student: req.user.id }).populate('assignment', ['title', 'dueDate']);
    res.json(submissions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
