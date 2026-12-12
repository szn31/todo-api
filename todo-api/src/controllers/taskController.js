const Task = require('../models/Task');
const ApiError = require('../utils/ApiError');

// Express 5 passes errors from async functions to the error handler automatically.

async function findTaskOr404(id) {
  const task = await Task.findById(id);
  if (!task) throw new ApiError(404, 'Task not found');
  return task;
}

// POST /api/tasks
exports.createTask = async (req, res) => {
  const { title, description, isCompleted, dueDate } = req.body;
  const task = await Task.create({ title, description, isCompleted, dueDate });
  res.status(201).location(`/api/tasks/${task.id}`).json(task);
};

// GET /api/tasks  and  GET /api/tasks?completed=true|false
exports.getTasks = async (req, res) => {
  const { completed } = req.query;
  const filter = {};

  if (completed !== undefined) {
    if (completed !== 'true' && completed !== 'false') {
      throw new ApiError(400, 'completed must be true or false');
    }
    filter.isCompleted = completed === 'true';
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.status(200).json(tasks);
};

// GET /api/tasks/:id
exports.getTask = async (req, res) => {
  const task = await findTaskOr404(req.params.id);
  res.status(200).json(task);
};

// PUT /api/tasks/:id  (replace: missing optional fields go back to defaults)
exports.replaceTask = async (req, res) => {
  const task = await findTaskOr404(req.params.id);
  const { title, description = null, isCompleted = false, dueDate = null } = req.body;
  task.set({ title, description, isCompleted, dueDate });
  await task.save();
  res.status(200).json(task);
};

// PATCH /api/tasks/:id  (change only the fields that were sent)
exports.updateTask = async (req, res) => {
  const task = await findTaskOr404(req.params.id);
  task.set(req.body); // the validator already blocked unknown fields
  await task.save();
  res.status(200).json(task);
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  const deleted = await Task.findByIdAndDelete(req.params.id);
  if (!deleted) throw new ApiError(404, 'Task not found');
  res.status(204).end();
};
