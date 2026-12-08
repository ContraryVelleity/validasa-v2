# Deploy ke Vercel

Catatan untuk siapa pun yang men-deploy proyek ini (termasuk AI agent lain).

## Satu langkah wajib: Vercel Blob

Produksi **tidak bisa menulis ke filesystem**. Filesystem fungsi Vercel
read-only dan hilang setiap deploy, jadi pengajuan dan foto unggahan disimpan
di Vercel Blob.

1. Buka project di Vercel → tab **Storage** → **Create** → **Blob**.
2. Hubungkan store ke project ini untuk environment **Production** (dan
   **Preview** kalau ingin preview bisa menerima pengajuan).
3. Vercel menambahkan `BLOB_READ_WRITE_TOKEN` sendiri. Tidak perlu menyalin
   nilai apa pun secara manual, dan jangan pernah menaruh token di repo.

Tanpa token, situs tetap tampil (laporan contoh masih muncul) tetapi pengajuan
baru akan ditolak dengan pesan "Pengajuan belum bisa disimpan".

## Yang ditulis aplikasi

| Lokasi di Blob | Akses | Isi |
| --- | --- | --- |
| `validasa/pengajuan.json` | private | Semua pengajuan baru + perubahan skor chef |
| `validasa/produk/<id>.jpg` | public | Foto produk yang diunggah UMKM (sudah dikompres 1600 px) |

Dokumen JSON dibaca dengan `useCache: false` supaya pengajuan yang baru masuk
langsung terlihat di halaman admin. Penulisan memakai ETag sebagai kunci
optimistis: dua chef yang menyimpan bersamaan tidak saling menimpa.

## Lokal

Tanpa `BLOB_READ_WRITE_TOKEN`, `npm run dev` memakai filesystem seperti biasa:

- `data/pengajuan.json`
- `public/produk/unggahan/`

Keduanya sudah masuk `.gitignore`.

## Sebelum build

```bash
npm install
npm run build
```

`sharp` (kompresi foto unggahan) dan `@vercel/blob` ada di `dependencies`, jadi
tidak perlu memasang apa pun secara manual. Route yang memakai `sharp` harus
berjalan di Node runtime, bukan Edge.
