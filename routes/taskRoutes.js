const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// Get all tasks
router.get('/', async (req, res, next) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

// Get one task
router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// Create task
router.post('/', async (req, res, next) => {
  try {
    // Validate request body
    if (!req.body.title) {
      return res.status(400).json({ message: 'Title is required' });
    }
    const newTask = new Task(req.body);
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    next(err);
  }
});

// Update task
router.put('/:id', async (req, res, next) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedTask);
  } catch (err) {
    next(err);
  }
});

// Delete task
router.delete('/:id', async (req, res, next) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
});
// mark all tasks as completed
router.put('/complete/all', async (req, res, next) => {
  try {
    await Task.updateMany({}, { completed: true });
    res.json({ message: 'All tasks marked as completed' });
  } catch (err) {
    next(err);
  }
});

// Export routes

module.exports = router;
