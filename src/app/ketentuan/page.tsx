import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Ketentuan layanan — VALIDASA",
  description:
    "Aturan layanan validasi rasa VALIDASA: siapa yang boleh mengajukan, biaya, batas tanggung jawab, dan cara laporan dipakai.",
};

const sections: LegalSection[] = [
  {
    id: "layanan",
    title: "Apa yang diberikan VALIDASA",
    paragraphs: [
      "VALIDASA menilai satu produk makanan atau minuman lewat lima chef yang bekerja terpisah. Setiap chef memberi skor enam dimensi, catatan, saran perbaikan, dan satu rekomendasi.",
      "Hasilnya berupa laporan yang memuat rata-rata skor, ringkasan catatan, rekomendasi mayoritas, dan uraian Temuan, Interpretasi, dan Tindakan. Laporan terbit paling lama tujuh hari kerja sejak penilaian kelima masuk.",
    ],
    note: "VALIDASA menilai rasa dan kelayakan produksi. Kami tidak menguji keamanan pangan, kandungan gizi, atau izin edar. Untuk itu, gunakan layanan uji laboratorium dan proses sertifikasi yang berlaku.",
  },
  {
    id: "peserta",
    title: "Siapa yang boleh mengajukan",
    items: [
      "Usaha makanan atau minuman yang berdomisili di Tangerang Selatan.",
      "Satu pengajuan berisi satu produk dan satu sampel. Menguji dua varian berarti dua pengajuan.",
      "Pengaju harus berwenang atas produk yang dikirim, atau mendapat izin dari pemilik resepnya.",
    ],
    note: "Domisili diperiksa manual oleh tim saat pengajuan pertama. Bila terbukti di luar Tangerang Selatan, pengajuan dapat dibatalkan.",
  },
  {
    id: "biaya",
    title: "Biaya",
    items: [
      "Pengajuan pertama gratis, tanpa kartu kredit.",
      "Pengajuan berikutnya Rp 30.000 per produk.",
      "Ongkos kirim sampel dari usaha ke dapur validasi ditanggung UMKM.",
      "Pembayaran dilakukan setelah pengajuan dikonfirmasi, bukan di muka.",
    ],
    note: "Harga dapat berubah. Perubahan berlaku untuk pengajuan baru, bukan pengajuan yang sudah dikirim.",
  },
  {
    id: "sampel",
    title: "Sampel yang dikirim",
    paragraphs: [
      "Sampel dikirim dalam kondisi layak konsumsi, dengan porsi cukup untuk lima penilaian. Untuk produk yang perlu disimpan dingin atau dipanaskan, sertakan petunjuk penanganan yang jelas.",
      "Sampel yang rusak dalam perjalanan karena kemasan tidak memadai tidak bisa dinilai. Dalam kasus itu, tim akan menghubungi kamu untuk mengatur pengiriman ulang.",
    ],
    note: "Sampel yang sudah dinilai tidak dikembalikan. Sisa sampel dibuang sesuai aturan kebersihan dapur setelah penilaian selesai.",
  },
  {
    id: "penilaian",
    title: "Cara penilaian bekerja",
    items: [
      "Chef ditetapkan VALIDASA dan bergiliran sesuai jenis produk. Kamu tidak bisa memilih chef.",
      "Setiap chef menilai sendiri-sendiri, tanpa berdiskusi dengan chef lain.",
      "Chef tidak mengetahui merek, kemasan berlabel, atau identitas pengaju.",
      "Lima penilaian wajib lengkap sebelum laporan terbit. Tidak ada laporan berdasarkan sebagian penilaian.",
      "Rekomendasi akhir mengikuti suara terbanyak. Bila tidak ada mayoritas, laporan menyebutkan hal itu apa adanya.",
    ],
  },
  {
    id: "hasil",
    title: "Memakai hasil laporan",
    paragraphs: [
      "Laporan adalah bahan pertimbangan, bukan jaminan laku di pasar. Kamu tetap pemegang keputusan produksi dan bertanggung jawab penuh atas produk yang dijual.",
      "VALIDASA tidak menjamin produk yang mendapat rekomendasi Lanjut akan berhasil secara komersial, dan tidak bertanggung jawab atas kerugian usaha yang timbul dari keputusan berdasarkan laporan.",
    ],
    note: "Kamu bebas menyebut pernah divalidasi VALIDASA, asalkan tidak mengubah angka, memotong konteks, atau menyiratkan dukungan di luar isi laporan.",
  },
  {
    id: "pengajuan-ulang",
    title: "Mengajukan ulang",
    paragraphs: [
      "Produk yang sudah diperbaiki boleh diajukan kembali. Pengajuan ulang dihitung sebagai pengajuan baru dan dikenakan biaya yang berlaku saat itu.",
      "Karena penilaian bersifat buta, sertakan catatan perubahan agar chef tahu apa yang sudah diperbaiki tanpa perlu mengetahui identitasmu.",
    ],
  },
  {
    id: "pembatalan",
    title: "Pembatalan dan penolakan",
    items: [
      "Kamu bisa membatalkan pengajuan sebelum sampel dijemput, tanpa biaya.",
      "VALIDASA bisa menolak atau membatalkan pengajuan bila sampel tidak layak dinilai, produk berisi bahan terlarang, atau data usaha tidak dapat diverifikasi.",
      "Bila pengajuan dibatalkan karena kesalahan di pihak VALIDASA, biaya yang sudah dibayar dikembalikan penuh.",
    ],
  },
  {
    id: "perubahan-ketentuan",
    title: "Perubahan ketentuan",
    paragraphs: [
      "Ketentuan ini bisa diperbarui seiring layanan berkembang. Versi terbaru selalu ada di halaman ini dan berlaku untuk pengajuan yang dikirim setelah tanggal pembaruan.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Ketentuan layanan"
      title="Aturan main sebelum sampelmu masuk dapur validasi."
      updated="7 Desember 2026"
      intro="Halaman ini menjelaskan apa yang VALIDASA berikan, siapa yang boleh mengajukan, biaya yang berlaku, dan batas tanggung jawab kami. Baca sebelum mengirim sampel."
      sections={sections}
      other={{ label: "Baca kebijakan privasi", href: "/privasi" }}
    />
  );
}
