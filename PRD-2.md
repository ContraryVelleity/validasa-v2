# PRD-2 — VALIDASA (Ringkas)

VALIDASA adalah layanan validasi rasa untuk UMKM F&B di **Tangerang Selatan**. UMKM mengirim satu sampel produk, **lima chef** menilainya secara terpisah, lalu UMKM menerima laporan untuk memutuskan: **lanjut, sesuaikan, atau batalkan** produksi.

Tagline: **"Rasa yang dibaca, bukan ditebak."** · Alur: **keputusan → penilaian → keputusan**.

---

## 1. Siapa yang pakai

| Peran | Fungsinya | Akun |
|---|---|---|
| Pemilik UMKM | Mengajukan produk, melacak status, membaca hasil. | Ya |
| Chef | Menilai sampel (kontrak dengan VALIDASA, tidak memakai aplikasi). | Tidak |
| Admin validasi | Menginput penilaian chef, mengelola pengajuan. | Ya |

## 2. Cara kerja

1. UMKM membuat **pengajuan produk**: data rasa + **foto produk (wajib)** + pilihan pengiriman sampel.
2. Sampel dikirim ke dapur validasi (Kurir instan: 1 hari / Kurir reguler: 2–3 hari).
3. **Lima chef tetap** menilai setiap pengajuan secara buta (tanpa tahu merek/pengaju), masing-masing memberi:
   - Skor 1–5 untuk 6 dimensi: **Rasa, Aroma, Tekstur, Penyajian, Konsistensi, Kelayakan produksi**.
   - Catatan, saran perbaikan, dan rekomendasi: **Lanjut / Sesuaikan / Batalkan**.
4. Admin validasi menginput penilaian tersebut ke sistem (chef tidak login).
5. Setelah 5 dari 5 penilaian masuk, terbit **laporan**: rata-rata skor, ringkasan catatan & saran, rekomendasi mayoritas, dan laporan **FIT (Temuan, Interpretasi, Tindakan)**. Terbit dalam **7 hari kerja**.

## 3. Aturan bisnis

- Layanan hanya untuk UMKM **di Tangerang Selatan**.
- Biaya bagi UMKM: **Rp 30.000 per pengajuan, pengajuan pertama gratis**.
- Biaya sampel dan honor chef ditanggung VALIDASA — **tidak ditampilkan ke UMKM**.
- Penilaian bersifat anonim: laporan tidak menampilkan identitas chef, dan chef tidak mengetahui merek pengaju.
- Satu pengajuan = satu produk + satu sampel + tepat 5 penilaian chef.
- UMKM tidak bisa memilih chef.

## 4. Halaman

| Halaman | Isi utama |
|---|---|
| **Beranda** | Penjelasan layanan, cara kerja, harga, contoh laporan, FAQ, CTA daftar/ajukan |
| **Daftar** | Nama pemilik, nama usaha, email, nomor WhatsApp, kata sandi |
| **Masuk** | Email, kata sandi |
| **Dashboard (Daftar Pengajuan Saya)** | Ringkasan + daftar pengajuan dengan status & progres `x dari 5 chef` |
| **Buat Pengajuan** | Form data produk, unggah foto, pilih kurir, ringkasan biaya, simpan draf / kirim |
| **Detail Pengajuan** | Data produk, status sampel, hasil penilaian, laporan FIT, rekomendasi akhir |
| **Profil dan Pengaturan** | Data usaha, notifikasi, tagihan, ganti kata sandi, keluar |
| **Admin Panel** | Daftar semua pengajuan + form input penilaian per chef |

Siklus status pengajuan: **Draf → Dikirim → Sampel dikirim → Sedang dinilai → Hasil terbit**.

## 5. Ketentuan tampilan (wajib)

- **Logo VALIDASA selalu di kiri atas** setiap halaman (`https://htmlhoster.com/p/PKGHS8VF/Logo-VALIDASA.png`).
- **Ikon memakai Hugeicons** (paket resmi, Stroke Rounded) — dilarang ikon buatan sendiri atau emoji.
- Setiap halaman punya versi **desktop dan mobile**, dioptimalkan untuk mobile.
- Seluruh teks antarmuka berbahasa **Indonesia**.

## 6. Yang bukan bagian produk

- Tidak ada survei, kuesioner, responden, atau polling.
- Tidak ada konsep cabang atau lokasi chef.
- Chef tidak punya akun dan tidak terlihat identitasnya di laporan.
- Tidak ada jual-beli produk di dalam platform.

## 7. Belum diputuskan

- Metode pembayaran biaya platform.
- Verifikasi domisili UMKM saat daftar.
- Batas kapasitas sampel per minggu di dapur validasi.