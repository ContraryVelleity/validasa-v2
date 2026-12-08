import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Kebijakan privasi — VALIDASA",
  description:
    "Data apa yang dikumpulkan VALIDASA, mengapa dikumpulkan, siapa yang bisa melihatnya, dan cara meminta penghapusan.",
};

const sections: LegalSection[] = [
  {
    id: "data-yang-dikumpulkan",
    title: "Data yang kami kumpulkan",
    paragraphs: [
      "Kami hanya meminta data yang dibutuhkan untuk memverifikasi usaha, menjemput sampel, dan menyusun laporan. Tidak ada pertanyaan tambahan di luar itu.",
    ],
    items: [
      "Data akun: nama pemilik, nama usaha, email, nomor WhatsApp, dan kata sandi yang disimpan dalam bentuk terenkripsi.",
      "Data pengajuan: nama produk, kategori, deskripsi rasa, bahan utama, target pembeli, dan satu foto produk.",
      "Data pengiriman: alamat penjemputan sampel dan pilihan kurir.",
      "Data penilaian: skor enam dimensi, catatan chef, dan rekomendasi Lanjut, Sesuaikan, atau Batalkan.",
    ],
  },
  {
    id: "cara-penggunaan",
    title: "Cara data dipakai",
    items: [
      "Memverifikasi bahwa usaha berada di Tangerang Selatan.",
      "Mengatur penjemputan sampel dan menghubungi kamu lewat WhatsApp bila ada jadwal yang perlu dikonfirmasi.",
      "Menilai produk dan menyusun laporan FIT beserta rekomendasi mayoritas.",
      "Menampilkan riwayat pengajuan dan laporan di dashboard akunmu.",
    ],
    note: "Kami tidak memakai data pengajuan untuk iklan, tidak menjualnya, dan tidak membagikannya ke pihak ketiga untuk kepentingan pemasaran.",
  },
  {
    id: "penilaian-buta",
    title: "Penilaian buta dan anonim",
    paragraphs: [
      "Chef menerima sampel tanpa merek, kemasan berlabel identitas, atau keterangan pengaju. Yang mereka nilai hanya produknya.",
      "Profil kelima chef ditampilkan terbuka, tetapi setiap skor dan catatan di laporan tidak diberi nama. Kamu membaca penilaian per dimensi, bukan siapa yang menulis apa.",
    ],
    note: "Karena arah sebaliknya tetap tertutup, penilaian tidak bisa diarahkan ke satu chef tertentu dan tidak bisa dipakai untuk menekan chef.",
  },
  {
    id: "siapa-melihat",
    title: "Siapa yang bisa melihat",
    items: [
      "Kamu, lewat akun UMKM, bisa melihat seluruh pengajuan dan laporan milikmu.",
      "Admin validasi bisa melihat data pengajuan untuk menginput penilaian dan menerbitkan laporan.",
      "Chef hanya menerima sampel fisik dan lembar penilaian, tanpa akses ke akun atau data usaha.",
      "Penyedia kurir menerima alamat penjemputan dan nama usaha sebatas keperluan pengiriman.",
    ],
  },
  {
    id: "penyimpanan",
    title: "Berapa lama disimpan",
    items: [
      "Data akun disimpan selama akun aktif.",
      "Laporan yang sudah terbit disimpan 12 bulan sejak tanggal terbit, lalu dihapus permanen.",
      "Pengajuan yang dibatalkan atau tidak pernah dikirim dihapus 90 hari setelah terakhir diubah.",
      "Bila kamu meminta penghapusan akun, data akun dihapus dan laporan tetap tersimpan sampai masa 12 bulan berakhir agar riwayat penilaian tidak hilang di tengah jalan.",
    ],
  },
  {
    id: "hak-kamu",
    title: "Hak kamu",
    paragraphs: [
      "Kamu bisa meminta salinan data, memperbaiki data yang keliru, atau mengajukan penghapusan akun kapan saja. Permintaan diproses paling lama 14 hari kerja.",
      "Perbaikan data usaha, email, dan nomor WhatsApp bisa langsung dilakukan sendiri di halaman pengaturan akun.",
    ],
    note: "Permintaan penghapusan bisa diajukan dari halaman pengaturan atau lewat kontak di bawah.",
  },
  {
    id: "keamanan",
    title: "Keamanan",
    paragraphs: [
      "Kata sandi disimpan dalam bentuk hash, bukan teks asli, sehingga tidak bisa dibaca tim VALIDASA. Akses ke panel admin dibatasi pada akun admin validasi.",
      "Meski begitu, tidak ada sistem yang sepenuhnya bebas risiko. Kalau kamu menemukan celah atau menerima pesan mencurigakan yang mengaku dari VALIDASA, laporkan lewat kontak resmi di bawah.",
    ],
  },
  {
    id: "perubahan",
    title: "Perubahan kebijakan",
    paragraphs: [
      "Kalau ada perubahan cara kami mengelola data, halaman ini diperbarui dan tanggal di bagian atas ikut berubah. Perubahan yang memengaruhi hakmu akan diberitahukan lewat email terdaftar sebelum berlaku.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Kebijakan privasi"
      title="Data yang kamu berikan, dan apa yang kami lakukan dengannya."
      updated="7 Desember 2026"
      intro="Halaman ini menjelaskan data apa yang dikumpulkan VALIDASA, mengapa dikumpulkan, siapa yang bisa melihatnya, dan cara meminta penghapusan. Ditulis dengan bahasa biasa, bukan bahasa hukum yang menyulitkan."
      sections={sections}
      other={{ label: "Baca ketentuan layanan", href: "/ketentuan" }}
    />
  );
}
