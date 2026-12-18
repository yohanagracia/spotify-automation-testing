require('dotenv').config();
const request = require('supertest');

const API_URL = 'https://api.spotify.com';
const ACCOUNTS_URL = 'https://accounts.spotify.com';

// Mengambil access token (Client Credentials Flow).
// Cukup untuk endpoint publik seperti pencarian.
// Playlist dan pemutaran butuh token pengguna (Authorization Code Flow), dibuat di tahap berikutnya.
async function getAppToken() {
  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } = process.env;
  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET) {
    throw new Error('SPOTIFY_CLIENT_ID / SPOTIFY_CLIENT_SECRET belum diisi di file .env');
  }
  const basic = Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString('base64');
  const res = await request(ACCOUNTS_URL)
    .post('/api/token')
    .set('Authorization', `Basic ${basic}`)
    .type('form')
    .send({ grant_type: 'client_credentials' });
  if (res.status !== 200) {
    throw new Error(`Gagal mengambil token, status ${res.status}: ${JSON.stringify(res.body)}`);
  }
  return res.body.access_token;
}

module.exports = { API_URL, getAppToken };
