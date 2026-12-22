const mongoose = require('mongoose');
const Task = require('../models/Task');

const allowedFields = ['title', 'description', 'isCompleted', 'dueDate'];

function validatePayload(body, { partial = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'Request body must be a JSON object.';
  const keys = Object.keys(body);
  if (!keys.length) return 'At least one task field must be provided.';
  const unknown = keys.filter((key) => !allowedFields.includes(key));
  if (unknown.length) return `Unknown field(s): ${unknown.join(', ')}.`;
  if (!partial && (typeof body.title !== 'string' || !body.title.trim())) return 'Title is required and must be a non-empty string.';
  if (body.title !== undefined && (typeof body.title !== 'string' || !body.title.trim())) return 'Title must be a non-empty string.';
  if (body.title !== undefined && body.title.trim().length > 100) return 'Title cannot exceed 100 characters.';
  if (body.description !== undefined && typeof body.description !== 'string') return 'Description must be a string.';
  if (body.isCompleted !== undefined && typeof body.isCompleted !== 'boolean') return 'isCompleted must be a boolean.';
  if (body.dueDate !== undefined && body.dueDate !== null && (typeof body.dueDate !== 'string' || Number.isNaN(Date.parse(body.dueDate)))) return 'dueDate must be a valid date string or null.';
  return null;
}

function validId(id) { return mongoose.isValidObjectId(id); }

exports.createTask = async (req, res, next) => {
  try {
    const problem = validatePayload(req.body);
    if (problem) return res.status(400).json({ error: problem });
    const task = await Task.create(req.body);
    return res.status(201).json({ data: task });
  } catch (error) { next(error); }
};

exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      if (!['true', 'false'].includes(req.query.completed)) return res.status(400).json({ error: 'completed must be true or false.' });
      filter.isCompleted = req.query.completed === 'true';
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ count: tasks.length, data: tasks });
  } catch (error) { next(error); }
};

exports.getTask = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ error: 'Invalid task ID format.' });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found.' });
    return res.status(200).json({ data: task });
  } catch (error) { next(error); }
};

exports.updateTask = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ error: 'Invalid task ID format.' });
    const partial = req.method === 'PATCH';
    const problem = validatePayload(req.body, { partial });
    if (problem) return res.status(400).json({ error: problem });
    const update = { ...req.body };
    if (update.title !== undefined) update.title = update.title.trim();
    const task = await Task.findByIdAndUpdate(req.params.id, update, {
      new: true, runValidators: true, context: 'query'
    });
    if (!task) return res.status(404).json({ error: 'Task not found.' });
    return res.status(200).json({ data: task });
  } catch (error) { next(error); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ error: 'Invalid task ID format.' });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found.' });
    return res.status(200).json({ message: 'Task deleted successfully.', data: task });
  } catch (error) { next(error); }
};
