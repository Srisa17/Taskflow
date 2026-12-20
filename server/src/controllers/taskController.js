import mongoose from 'mongoose';
import Task from '../models/Task.js';
import Project from '../models/Project.js';

const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export async function listTasks(req, res, next) {
  try {
    const filter = { owner: req.user._id };
    if (req.query.project) filter.project = req.query.project;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.q) filter.title = { $regex: escapeRegex(req.query.q.slice(0, 80)), $options: 'i' };
    const tasks = await Task.find(filter).populate('project', 'name color').sort({ dueDate: 1, createdAt: -1 });
    res.json({ tasks });
  } catch (err) { next(err); }
}

export async function createTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.body.project) || !await Project.exists({ _id: req.body.project, owner: req.user._id })) {
      return res.status(400).json({ message: 'Select a project that belongs to your account' });
    }
    const task = await Task.create({ ...req.body, owner: req.user._id, dueDate: req.body.dueDate || null });
    await task.populate('project', 'name color');
    res.status(201).json({ task });
  } catch (err) { next(err); }
}

export async function updateTask(req, res, next) {
  try {
    const updates = { ...req.body };
    if (updates.project && !await Project.exists({ _id: updates.project, owner: req.user._id })) {
      return res.status(400).json({ message: 'Select a project that belongs to your account' });
    }
    if (updates.dueDate === '') updates.dueDate = null;
    const task = await Task.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, updates, { new: true, runValidators: true }).populate('project', 'name color');
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ task });
  } catch (err) { next(err); }
}

export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) { next(err); }
}
