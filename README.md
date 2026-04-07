# todo-microservice
Introduction to Microservice

A simple RESTful Todo microservice built with Node.js and Express to demonstrate microservice concepts.

## Features

- Create, read, update, and delete (CRUD) todos
- RESTful API design
- Health check endpoint
- Containerised with Docker

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Docker](https://www.docker.com/) (optional)

### Run locally

```bash
npm install
npm start
```

The service starts on `http://localhost:3000`.

### Run with Docker

```bash
docker-compose up --build
```

## API Reference

| Method | Endpoint       | Description          |
|--------|----------------|----------------------|
| GET    | /health        | Health check         |
| GET    | /todos         | List all todos       |
| GET    | /todos/:id     | Get a todo by ID     |
| POST   | /todos         | Create a new todo    |
| PUT    | /todos/:id     | Update a todo        |
| DELETE | /todos/:id     | Delete a todo        |

### Example requests

```bash
# Create a todo
curl -X POST http://localhost:3000/todos \
  -H 'Content-Type: application/json' \
  -d '{"title":"Buy milk"}'

# List all todos
curl http://localhost:3000/todos

# Update a todo
curl -X PUT http://localhost:3000/todos/1 \
  -H 'Content-Type: application/json' \
  -d '{"completed":true}'

# Delete a todo
curl -X DELETE http://localhost:3000/todos/1
```

## Running Tests

```bash
npm test
```
