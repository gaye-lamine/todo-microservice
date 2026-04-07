const express = require('express');
const app = express();

app.use(express.json());

const todosRouter = require('./routes/todos');
app.use('/todos', todosRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
