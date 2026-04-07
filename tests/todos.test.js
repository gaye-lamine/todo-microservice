const request = require('supertest');
const app = require('../src/app');
const Todo = require('../src/models/todo');

beforeEach(() => {
  Todo.reset();
});

describe('GET /health', () => {
  it('should return status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('GET /todos', () => {
  it('should return an empty array initially', async () => {
    const res = await request(app).get('/todos');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('should return all todos', async () => {
    await request(app).post('/todos').send({ title: 'Buy milk' });
    await request(app).post('/todos').send({ title: 'Walk dog' });
    const res = await request(app).get('/todos');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(2);
  });
});

describe('POST /todos', () => {
  it('should create a new todo', async () => {
    const res = await request(app).post('/todos').send({ title: 'Buy milk' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toMatchObject({ id: 1, title: 'Buy milk', completed: false });
  });

  it('should return 400 when title is missing', async () => {
    const res = await request(app).post('/todos').send({});
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('message');
  });

  it('should return 400 when title is empty', async () => {
    const res = await request(app).post('/todos').send({ title: '  ' });
    expect(res.statusCode).toBe(400);
  });
});

describe('GET /todos/:id', () => {
  it('should return a todo by id', async () => {
    await request(app).post('/todos').send({ title: 'Buy milk' });
    const res = await request(app).get('/todos/1');
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ id: 1, title: 'Buy milk' });
  });

  it('should return 404 for unknown id', async () => {
    const res = await request(app).get('/todos/999');
    expect(res.statusCode).toBe(404);
  });
});

describe('PUT /todos/:id', () => {
  it('should update a todo', async () => {
    await request(app).post('/todos').send({ title: 'Buy milk' });
    const res = await request(app).put('/todos/1').send({ completed: true });
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ id: 1, completed: true });
  });

  it('should return 404 for unknown id', async () => {
    const res = await request(app).put('/todos/999').send({ completed: true });
    expect(res.statusCode).toBe(404);
  });
});

describe('DELETE /todos/:id', () => {
  it('should delete a todo', async () => {
    await request(app).post('/todos').send({ title: 'Buy milk' });
    const res = await request(app).delete('/todos/1');
    expect(res.statusCode).toBe(204);
  });

  it('should return 404 for unknown id', async () => {
    const res = await request(app).delete('/todos/999');
    expect(res.statusCode).toBe(404);
  });
});
