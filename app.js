require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.json());

// Initial todos
let todos = [
  { id: 1, task: 'Learn Node.js', completed: false },
  { id: 2, task: 'Build CRUD API', completed: true },
  { id: 3, task: 'Practice Express.js', completed: false },
  { id: 4, task: 'Build CRUD API', completed: true },
];

// GET All – Read all todos
app.get('/todos', (req, res) => {
  res.status(200).json(todos);
});

// GET Completed – Read completed todos
app.get('/todos/completed', (req, res) => {
  const completed = todos.filter((t) => t.completed);
  res.status(200).json(completed);
});

// GET Single – Read one todo by ID
app.get('/todos/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: 'Invalid todo ID' });
  }

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  res.status(200).json(todo);
});

// POST – Create a new todo
app.post('/todos', (req, res) => {
  const { task, completed = false } = req.body;

  if (!task || typeof task !== 'string') {
    return res.status(400).json({
      message: 'A valid task is required',
    });
  }

  if (typeof completed !== 'boolean') {
    return res.status(400).json({
      message: 'Completed must be true or false',
    });
  }

  const newTodo = {
    id: todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1,
    task,
    completed,
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
});

// PATCH – Update an existing todo
app.patch('/todos/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: 'Invalid todo ID' });
  }

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({
      message: 'Todo not found',
    });
  }

  const { task, completed } = req.body;

  if (task !== undefined && (typeof task !== 'string' || !task.trim())) {
    return res.status(400).json({
      message: 'Task must be a non-empty string',
    });
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({
      message: 'Completed must be true or false',
    });
  }

  if (task !== undefined) todo.task = task;
  if (completed !== undefined) todo.completed = completed;

  res.status(200).json(todo);
});

// DELETE – Remove a todo
app.delete('/todos/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: 'Invalid todo ID' });
  }

  const initialLength = todos.length;

  todos = todos.filter((t) => t.id !== id);

  if (todos.length === initialLength) {
    return res.status(404).json({
      message: 'Todo not found',
    });
  }

  res.status(204).send();
});

// Handle invalid JSON and other errors
app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(err.status || 500).json({
    error: err.status === 400 ? 'Invalid JSON request body' : 'Server error!',
  });
});

// Start server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
