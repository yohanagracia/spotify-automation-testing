const request = require('supertest');
const { API_URL, getAppToken } = require('./helpers');

describe('Fitur Pencarian (Unit/API Testing)', () => {
  let token;

  beforeAll(async () => {
    token = await getAppToken();
  });

  test('UT-01: cari lagu dengan kata kunci valid mengembalikan 200 dan daftar lagu', async () => {
    const res = await request(API_URL)
      .get('/v1/search')
      .query({ q: 'Coldplay', type: 'track', limit: 5 })
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.tracks.items.length).toBeGreaterThan(0);
    expect(res.body.tracks.items[0]).toHaveProperty('name');
  });

  test('UT-02: cari artis dengan kata kunci valid mengembalikan 200 dan daftar artis', async () => {
    const res = await request(API_URL)
      .get('/v1/search')
      .query({ q: 'Coldplay', type: 'artist', limit: 5 })
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.artists.items.length).toBeGreaterThan(0);
  });

  test('UT-03: pencarian dengan kata kunci kosong ditolak (400)', async () => {
    const res = await request(API_URL)
      .get('/v1/search')
      .query({ q: '', type: 'track' })
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(400);
  });

  test('UT-04: pencarian tanpa token ditolak (401)', async () => {
    const res = await request(API_URL)
      .get('/v1/search')
      .query({ q: 'Coldplay', type: 'track' });

    expect(res.status).toBe(401);
  });
});
