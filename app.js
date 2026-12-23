const express = require('express');
const app = express();

app.use(express.json());

// Initial todos
let todos = [
  { id: 1, task: 'Learn Node.js', completed: false },
  { id: 2, task: 'Build CRUD API', completed: true },
  { id: 3, task: 'Build CRUD API', completed: false },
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
  const id = parseInt(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  res.status(200).json(todo);
});

// POST New – Create a todo
app.post('/todos', (req, res) => {
  const { task, completed = false } = req.body;

  if (!task || typeof task !== 'string') {
    return res.status(400).json({ message: 'A valid task is required' });
  }

  const newTodo = {
    id: todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1,
    task,
    completed,
  };

  todos.push(newTodo);

  res.status(201).json(newTodo);
});

// PATCH Update – Update a todo
app.patch('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  const { task, completed } = req.body;

  if (task !== undefined && typeof task !== 'string') {
    return res.status(400).json({ message: 'Task must be a string' });
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ message: 'Completed must be a boolean' });
  }

  Object.assign(todo, { task, completed });

  res.status(200).json(todo);
});

// DELETE Remove – Delete a todo
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;

  todos = todos.filter((t) => t.id !== id);

  if (todos.length === initialLength) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  res.status(204).send();
});

// Error-handling middleware
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({ error: 'Server error!' });
});

// Start server
const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
