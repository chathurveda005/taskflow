const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const Task = require('../src/models/Task');

let mongod;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});

afterEach(async () => {
  await Task.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

describe('POST /api/tasks', () => {
  it('creates a task with defaults', async () => {
    const res = await request(app).post('/api/tasks').send({ title: 'Write tests' });
    expect(res.status).toBe(201);
    expect(res.body.status).toBe('todo');
    expect(res.body.priority).toBe('medium');
    expect(await Task.countDocuments()).toBe(1);
  });

  it('rejects a missing/short title', async () => {
    const res = await request(app).post('/api/tasks').send({ title: 'a' });
    expect(res.status).toBe(400);
    expect(res.body.errors).toContain('Title must be at least 3 characters');
  });

  it('rejects an invalid priority', async () => {
    const res = await request(app).post('/api/tasks').send({ title: 'Valid title', priority: 'urgent' });
    expect(res.status).toBe(400);
  });

  it('rejects malformed JSON', async () => {
    const res = await request(app).post('/api/tasks').set('Content-Type', 'application/json').send('{bad');
    expect(res.status).toBe(400);
  });
});

describe('GET /api/tasks', () => {
  beforeEach(async () => {
    await Task.create([
      { title: 'Buy milk', priority: 'low' },
      { title: 'Fix bug', priority: 'high', status: 'in-progress' },
      { title: 'Deploy app', priority: 'high', status: 'done' },
    ]);
  });

  it('lists all tasks', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.body).toHaveLength(3);
  });

  it('filters by priority and status', async () => {
    const res = await request(app).get('/api/tasks?priority=high&status=done');
    expect(res.body).toHaveLength(1);
    expect(res.body[0].title).toBe('Deploy app');
  });

  it('searches by title (case-insensitive)', async () => {
    const res = await request(app).get('/api/tasks?search=FIX');
    expect(res.body).toHaveLength(1);
  });
});

describe('PUT/DELETE /api/tasks/:id', () => {
  it('updates a task', async () => {
    const t = await Task.create({ title: 'Old title' });
    const res = await request(app).put(`/api/tasks/${t._id}`).send({ status: 'done' });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('done');
  });

  it('runs validators on update', async () => {
    const t = await Task.create({ title: 'Old title' });
    const res = await request(app).put(`/api/tasks/${t._id}`).send({ status: 'nope' });
    expect(res.status).toBe(400);
  });

  it('returns 404 for a missing task', async () => {
    const res = await request(app).delete(`/api/tasks/${new mongoose.Types.ObjectId()}`);
    expect(res.status).toBe(404);
  });

  it('returns 400 for an invalid id', async () => {
    const res = await request(app).get('/api/tasks/not-an-id');
    expect(res.status).toBe(400);
  });

  it('deletes a task', async () => {
    const t = await Task.create({ title: 'Delete me' });
    const res = await request(app).delete(`/api/tasks/${t._id}`);
    expect(res.status).toBe(200);
    expect(await Task.countDocuments()).toBe(0);
  });
});
