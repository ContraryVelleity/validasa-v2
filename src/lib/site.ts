export const contact = {
  whatsapp: "6285123607432",
  whatsappDisplay: "+62 851-2360-7432",
  email: "ramaakbarandikha@gmail.com",
} as const;

export const navLinks = [
  { label: "Cara kerja", href: "#cara-kerja" },
  { label: "Dimensi", href: "#dimensi" },
  { label: "Contoh laporan", href: "#laporan" },
  { label: "Harga", href: "#harga" },
  { label: "FAQ", href: "#faq" },
] as const;

export const steps = [
  {
    title: "Ajukan produk",
    body: "Isi data rasa, unggah satu foto produk, lalu pilih cara kirim sampel. Pengajuan pertama gratis.",
    meta: "± 5 menit",
  },
  {
    title: "Kirim sampel",
    body: "Sampel dikirim ke dapur validasi. Kurir instan satu hari, kurir reguler dua sampai tiga hari.",
    meta: "1–3 hari",
  },
  {
    title: "Lima chef menilai",
    body: "Setiap chef menilai sendiri-sendiri tanpa tahu merek dan identitas pengaju. Tanpa diskusi antar chef.",
    meta: "Buta, terpisah",
  },
  {
    title: "Laporan FIT terbit",
    body: "Rata-rata skor, ringkasan catatan, rekomendasi mayoritas, dan temuan–interpretasi–tindakan.",
    meta: "7 hari kerja",
  },
] as const;

export const dimensions = [
  {
    name: "Rasa",
    body: "Keseimbangan gurih, manis, asin, asam, dan pahit saat suhu saji.",
    icon: "utensils",
  },
  {
    name: "Aroma",
    body: "Kekuatan dan ketepatan wangi sebelum suapan pertama.",
    icon: "wind",
  },
  {
    name: "Tekstur",
    body: "Gigitan, kelembutan, dan konsistensi di dalam mulut.",
    icon: "layers",
  },
  {
    name: "Penyajian",
    body: "Tampilan piring, porsi, dan kesiapan produk saat diterima pembeli.",
    icon: "plate",
  },
  {
    name: "Konsistensi",
    body: "Kestabilan rasa antar batch—apakah batch kedua sama dengan pertama.",
    icon: "repeat",
  },
  {
    name: "Kelayakan produksi",
    body: "Realistis atau tidak dijalankan harian dengan alat dan tenaga yang ada.",
    icon: "factory",
  },
] as const;

export const faqs = [
  {
    q: "Siapa yang boleh mengajukan?",
    a: "UMKM F&B yang berdomisili di Tangerang Selatan. Verifikasi domisili masih dibahas, sementara ini dicek manual oleh tim saat pengajuan pertama.",
  },
  {
    q: "Apakah saya bisa memilih chef?",
    a: "Tidak. Chef ditetapkan VALIDASA dan bergiliran sesuai jenis produk. Ini menjaga penilaian tetap netral dan tidak bisa diarahkan.",
  },
  {
    q: "Apakah chef tahu produk saya?",
    a: "Tidak. Sampel disajikan tanpa merek, kemasan, atau identitas pengaju. Chef hanya menilai produknya.",
  },
  {
    q: "Berapa biayanya?",
    a: "Rp 30.000 per pengajuan, dan pengajuan pertama gratis. Honor chef ditanggung VALIDASA. Ongkos kirim sampel dari usahamu ke dapur validasi ditanggung kamu.",
  },
  {
    q: "Apa arti rekomendasi Lanjut, Sesuaikan, Batalkan?",
    a: "Lanjut berarti produk siap diproduksi. Sesuaikan berarti ada perbaikan spesifik yang perlu dicoba dulu. Batalkan berarti masalahnya mendasar dan perlu resep atau konsep ulang.",
  },
  {
    q: "Berapa lama sampai hasil keluar?",
    a: "Tujuh hari kerja sejak kelima penilaian masuk. Progres bisa dipantau di dashboard, termasuk berapa chef yang sudah menilai.",
  },
  {
    q: "Bagaimana kalau hasilnya tidak sesuai harapan?",
    a: "Laporan menyertakan saran perbaikan per dimensi. Kamu bisa mengajukan ulang produk yang sudah diperbaiki sebagai pengajuan baru.",
  },
] as const;

export const sampleReport = {
  product: "Sambal bawang kemasan 150 ml",
  category: "Saus & sambal",
  scores: [
    { name: "Rasa", value: 4.4 },
    { name: "Aroma", value: 4.0 },
    { name: "Tekstur", value: 3.6 },
    { name: "Penyajian", value: 4.2 },
    { name: "Konsistensi", value: 3.2 },
    { name: "Kelayakan produksi", value: 4.6 },
  ],
  average: 4.0,
  verdict: "Sesuaikan",
  verdictCount: { lanjut: 1, sesuaikan: 3, batalkan: 1 },
  fit: [
    {
      label: "Temuan",
      body: "Konsistensi terendah (3,2). Dua chef mencatat tingkat kepedasan berbeda antara sampel pertama dan kedua. Tekstur dinilai terlalu berminyak oleh tiga chef.",
    },
    {
      label: "Interpretasi",
      body: "Selisih pedas muncul karena takaran cabai masih dikira-kira per batch, bukan ditimbang. Minyak yang berlebih menutup aroma bawang dan membuat sambal cepat berbau tengik.",
    },
    {
      label: "Tindakan",
      body: "Timbang cabai dan bawang per batch dengan skala 1 gram. Kurangi minyak 15 persen, lalu uji dua batch berturut-turut sebelum mengajukan ulang.",
    },
  ],
} as const;
