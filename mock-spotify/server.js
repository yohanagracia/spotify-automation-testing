// Mock API server untuk performance testing dengan JMeter.
// Semua data PALSU buatan sendiri, bukan konten Spotify.
const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());

const PORT = 8089;
const playlists = {};
const startedAt = Date.now();
const stats = { total: 0, ok: 0, clientError: 0, serverError: 0, log: [] };

// Halaman dasbor dan statistik (tanpa token)
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "dashboard.html")));
app.get("/favicon.ico", (req, res) => res.sendStatus(204));
app.get("/__stats", (req, res) => {
  res.json({ ...stats, uptimeSec: Math.floor((Date.now() - startedAt) / 1000) });
});
app.post("/__reset", (req, res) => {
  stats.total = stats.ok = stats.clientError = stats.serverError = 0;
  stats.log = [];
  res.sendStatus(204);
});

// Catat setiap request ke /v1 untuk ditampilkan di dasbor
app.use("/v1", (req, res, next) => {
  const t0 = Date.now();
  res.on("finish", () => {
    stats.total++;
    if (res.statusCode < 300) stats.ok++;
    else if (res.statusCode < 500) stats.clientError++;
    else stats.serverError++;
    stats.log.unshift({
      time: new Date().toLocaleTimeString("id-ID"),
      method: req.method,
      path: req.originalUrl.split("?")[0],
      status: res.statusCode,
      ms: Date.now() - t0,
    });
    stats.log = stats.log.slice(0, 15);
  });
  next();
});

// Simulasi waktu respons 50-150 ms
app.use("/v1", (req, res, next) => setTimeout(next, 50 + Math.random() * 100));

// Wajib token (meniru perilaku 401)
app.use("/v1", (req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: { status: 401, message: "No token provided" } });
  }
  next();
});

// 1. Pencarian
app.get("/v1/search", (req, res) => {
  const q = (req.query.q || "").trim();
  if (!q) return res.status(400).json({ error: { status: 400, message: "No search query" } });
  const items = [1, 2, 3].map((n) => ({
    id: `track${n}`, name: `Lagu Palsu ${n} untuk "${q}"`, uri: `mock:track:${n}`,
  }));
  res.status(200).json({ tracks: { items } });
});

// 2. Buat playlist
app.post("/v1/users/:userId/playlists", (req, res) => {
  const id = "pl" + Date.now() + Math.floor(Math.random() * 1000);
  playlists[id] = { id, name: req.body.name || "Tanpa nama", tracks: [] };
  res.status(201).json(playlists[id]);
});

// 3. Tambah lagu
app.post("/v1/playlists/:id/tracks", (req, res) => {
  const pl = playlists[req.params.id];
  if (!pl) return res.status(404).json({ error: { status: 404, message: "Playlist not found" } });
  pl.tracks.push(...(req.body.uris || []));
  res.status(201).json({ snapshot_id: "snap" + pl.tracks.length });
});

// 4. Lihat isi playlist
app.get("/v1/playlists/:id", (req, res) => {
  const pl = playlists[req.params.id];
  if (!pl) return res.status(404).json({ error: { status: 404, message: "Playlist not found" } });
  res.status(200).json(pl);
});

// 5. Hapus lagu
app.delete("/v1/playlists/:id/tracks", (req, res) => {
  const pl = playlists[req.params.id];
  if (!pl) return res.status(404).json({ error: { status: 404, message: "Playlist not found" } });
  const remove = (req.body.tracks || []).map((t) => t.uri);
  pl.tracks = pl.tracks.filter((u) => !remove.includes(u));
  res.status(200).json({ snapshot_id: "snap" + pl.tracks.length });
});

// 6. Kontrol pemutaran
app.put("/v1/me/player/play", (req, res) => res.sendStatus(204));
app.put("/v1/me/player/pause", (req, res) => res.sendStatus(204));
app.post("/v1/me/player/next", (req, res) => res.sendStatus(204));
app.post("/v1/me/player/previous", (req, res) => res.sendStatus(204));

app.listen(PORT, () => console.log(`Mock server jalan di http://localhost:${PORT}`));
