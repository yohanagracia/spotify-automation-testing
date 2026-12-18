# Spotify Automation Testing

Pengujian otomatis multi-level pada Spotify (Web API dan Web Player): Unit/API, Integration, End-to-End, Performance, dan Security Testing dengan Supertest, Playwright, JMeter, dan SonarQube.

Project Akhir KPPL, Kelompok 2. Dibuat untuk keperluan akademik dan tidak berafiliasi dengan Spotify.

**Judul laporan:** Analisis Kualitas Aplikasi Spotify melalui Pengujian Otomatis Multi-Level pada Fitur Pencarian, Pemutaran Musik, dan Manajemen Playlist

## Anggota
- Adilah Annisa
- Agustian Putra Sibarani
- Ricardo Leksi Siregar
- Yohana Gracia Hutapea

## Fitur yang diuji
Pencarian lagu dan artis, pemutaran musik (play, pause, next, previous), dan manajemen playlist.

## Struktur folder
| Folder | Isi | Tools |
|---|---|---|
| `api-tests/` | Unit (API) dan Integration testing | Supertest + Jest |
| `e2e-tests/` | End-to-End testing | Playwright |
| `performance-tests/` | Skenario beban (.jmx) | JMeter |
| `docs/` | Screenshot dan bukti pengujian | - |

## Status progres
| Jenis pengujian | Status |
|---|---|
| Unit (API) | Dalam proses (pencarian) |
| Integration | Direncanakan |
| End-to-End | Direncanakan |
| Performance | Direncanakan |
| Security (SonarQube) | Direncanakan |

## Cara menjalankan
1. Instal Node.js (versi LTS).
2. Buat app di Spotify Developer Dashboard, lalu catat Client ID dan Client Secret.
3. Salin `.env.example` menjadi `.env`, lalu isi Client ID dan Client Secret.
4. Jalankan:
   ```bash
   npm install
   npm test
   ```

## Batasan
- Spotify diuji lewat Web API dan Web Player; kode sumber Spotify tidak dapat diakses.
- Pengujian kontrol pemutaran via API membutuhkan akun Premium.
- Beban performance test dibatasi oleh rate limit Spotify.
- SonarQube menganalisis kode pengujian kelompok, bukan kode Spotify.
