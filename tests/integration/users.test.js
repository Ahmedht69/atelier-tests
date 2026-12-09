const request = require('supertest');
const app = require('../../src/app');
const { pool } = require('../../src/db');

beforeAll(async () => {
  await pool.query('DROP TABLE IF EXISTS users');
  await pool.query('CREATE TABLE users (id SERIAL PRIMARY KEY, nom TEXT NOT NULL, email TEXT NOT NULL)');
  await pool.query("INSERT INTO users (nom, email) VALUES ('Alice', 'alice@test.com')");
});

afterAll(() => pool.end());

describe('API', () => {
  test('GET /users/1 renvoie Alice', async () => {
    const res = await request(app).get('/users/1');
    expect(res.status).toBe(200);
    expect(res.body.nom).toBe('Alice');
  });

  test('GET /users/999 renvoie 404', async () => {
    const res = await request(app).get('/users/999');
    expect(res.status).toBe(404);
  });

  test('GET /users/abc renvoie 400', async () => {
    const res = await request(app).get('/users/abc');
    expect(res.status).toBe(400);
    expect(res.body.erreur).toBe('id invalide');
  });

  test('POST /login accepte le bon compte et refuse les autres', async () => {
    const ok = await request(app).post('/login').send({ email: 'alice@test.com', password: 'secret123' });
    expect(ok.status).toBe(200);
    const ko = await request(app).post('/login').send({ email: 'alice@test.com', password: 'faux' });
    expect(ko.status).toBe(401);
  });

  test('ne divulgue pas la technologie du serveur', async () => {
    const res = await request(app).get('/users/1');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });
});
