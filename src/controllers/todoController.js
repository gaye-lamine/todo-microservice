const Todo = require('../models/todo');

const getAllTodos = (req, res) => {
  res.json(Todo.getAll());
};

const getTodoById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const todo = Todo.getById(id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json(todo);
};

const createTodo = (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ message: 'Title is required' });
  }
  const todo = Todo.create({ title: title.trim(), completed: req.body.completed });
  res.status(201).json(todo);
};

const updateTodo = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const todo = Todo.update(id, req.body);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json(todo);
};

const deleteTodo = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const deleted = Todo.remove(id);
  if (!deleted) return res.status(404).json({ message: 'Todo not found' });
  res.status(204).send();
};

module.exports = { getAllTodos, getTodoById, createTodo, updateTodo, deleteTodo };
