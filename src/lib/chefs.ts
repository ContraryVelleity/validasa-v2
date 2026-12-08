/**
 * The five chefs on the panel.
 *
 * One entry per scoring slot, in slot order, so `chefs[index - 1]` is always
 * the chef for slot `index`. `short` is what fits in the narrow admin tabs;
 * `background` is what the long-press sheet on the landing page shows.
 */
export type Chef = {
  name: string;
  short: string;
  age: number;
  specialty: string;
  /** File name inside /public/foto-chef. Built from the PNG masters in
   *  assets-src/foto-chef by scripts/optimize-chef.mjs. */
  photo: string;
  /** object-position inside the 4:5 card tile; tall hats need the top kept. */
  photoFocus?: string;
  /** Two sentences: where the experience comes from. */
  bio: string;
  /** Third-person facts; the sheet renders them as a list. */
  credentials: { label: string; value: string }[];
  /** What this chef weighs most heavily when scoring. */
  focus: string;
};

export const chefs: Chef[] = [
  {
    name: "Bimo Prasetyo",
    short: "Bimo",
    age: 42,
    specialty: "Masakan Nusantara & sambal",
    photo: "Bimo_Prasetyo.webp",
    bio: "Delapan belas tahun di dapur masakan Nusantara. Sembilan tahun terakhir memegang dapur restoran 60 kursi di BSD dan menyusun sendiri resep sambal matangnya.",
    credentials: [
      { label: "Pengalaman", value: "18 tahun · masakan Nusantara" },
      { label: "Terakhir", value: "Head chef, restoran Nusantara di BSD" },
      { label: "Pelatihan", value: "Higiene sanitasi pangan, penilaian sensori" },
      { label: "Jumlah batch", value: "± 40 batch sambal per bulan" },
    ],
    focus: "Keseimbangan rasa, kadar pedas, dan konsistensi antar batch.",
  },
  {
    name: "Anindya Rahmawati",
    short: "Anindya",
    age: 34,
    specialty: "Pastry & bakery",
    photo: "Anindya_Rahmawati.webp",
    bio: "Sebelas tahun di pastry, enam tahun sebagai pastry chef hotel bintang empat di Jakarta dengan produksi roti dan kue sekitar 1.200 potong sehari.",
    credentials: [
      { label: "Pengalaman", value: "11 tahun · pastry & bakery" },
      { label: "Terakhir", value: "Pastry chef, hotel bintang empat Jakarta" },
      { label: "Pelatihan", value: "Bakery & viennoiserie, kontrol food cost" },
      { label: "Jumlah produksi", value: "± 1.200 potong per hari" },
    ],
    focus: "Tekstur, proses proofing, dan daya tahan produk setelah disimpan.",
  },
  {
    name: "Rizal Maulana",
    short: "Rizal",
    age: 39,
    specialty: "Lauk siap saji & katering",
    photo: "Rizal_Maulana.webp",
    bio: "Enam belas tahun di katering instansi. Terbiasa mengirim 3.000 porsi sehari dengan standar higiene tertulis dan jadwal produksi yang ketat.",
    credentials: [
      { label: "Pengalaman", value: "16 tahun · katering & lauk siap saji" },
      { label: "Terakhir", value: "Kepala produksi, katering instansi Tangerang" },
      { label: "Pelatihan", value: "HACCP dasar, pengemasan & distribusi" },
      { label: "Jumlah produksi", value: "± 3.000 porsi per hari" },
    ],
    focus: "Kelayakan produksi harian, konsistensi rasa pada porsi besar, dan daya tahan lauk.",
  },
  {
    name: "Sinta Wulandari",
    short: "Sinta",
    age: 31,
    specialty: "Minuman & kopi",
    photo: "Sinta_Wulandari.webp",
    bio: "Sembilan tahun di bar dan riset minuman. Menyusun 14 menu minuman untuk jaringan kedai di Jabodetabek, dari resep sampai takaran saji.",
    credentials: [
      { label: "Pengalaman", value: "9 tahun · minuman & kopi" },
      { label: "Terakhir", value: "Head barista & menu developer, kedai kopi" },
      { label: "Pelatihan", value: "Sertifikasi barista, kontrol ekstraksi" },
      { label: "Menu disusun", value: "14 menu minuman" },
    ],
    focus: "Aroma, keseimbangan manis dan asam, serta rasa saat disajikan dingin.",
  },
  {
    name: "Hendra Gunawan",
    short: "Hendra",
    age: 46,
    specialty: "Frozen food & pengawetan",
    photo: "Hendra_Gunawan.webp",
    photoFocus: "center top",
    bio: "Dua puluh dua tahun di produksi pangan beku, delapan tahun sebagai supervisor QC pabrik makanan beku di Tangerang. Terbiasa menilai produk sebelum dan sesudah thawing.",
    credentials: [
      { label: "Pengalaman", value: "22 tahun · pangan beku" },
      { label: "Terakhir", value: "Supervisor QC, pabrik frozen food" },
      { label: "Pelatihan", value: "HACCP, retort & vacuum packaging" },
      { label: "Cakupan uji", value: "Uji simpan 1–3 bulan per batch" },
    ],
    focus: "Tekstur setelah thawing, penyusutan berat, dan umur simpan.",
  },
];

export function chefForSlot(index: number): Chef {
  return chefs[index - 1] ?? chefs[0];
}
