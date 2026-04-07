let todos = [];
let nextId = 1;

const getAll = () => todos;

const getById = (id) => todos.find((t) => t.id === id);

const create = ({ title, completed = false }) => {
  const todo = { id: nextId++, title, completed };
  todos.push(todo);
  return todo;
};

const update = (id, { title, completed }) => {
  const todo = getById(id);
  if (!todo) return null;
  if (title !== undefined) todo.title = title;
  if (completed !== undefined) todo.completed = completed;
  return todo;
};

const remove = (id) => {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return false;
  todos.splice(index, 1);
  return true;
};

const reset = () => {
  todos = [];
  nextId = 1;
};

module.exports = { getAll, getById, create, update, remove, reset };
