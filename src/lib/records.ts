import { demoAccounts } from "@/lib/accounts";

/**
 * One validation record per submission.
 *
 * The dashboard and the admin queue used to keep separate seed arrays, so the
 * same product could read "Draf" in one space and "2 dari 5" in the other, and
 * a new submission existed only in the browser that sent it. Everything now
 * comes from this shape: the UMKM view, the admin view, and the detail pages
 * are three renderings of the same record.
 */

export type SubmissionStatus =
  | "draf"
  | "dikirim"
  | "sampel-dikirim"
  | "dinilai"
  | "hasil-terbit";

export type Verdict = "Lanjut" | "Sesuaikan" | "Batalkan";

export type DimensionScore = { name: string; value: number };

export const dimensionNames = [
  "Rasa",
  "Aroma",
  "Tekstur",
  "Penyajian",
  "Konsistensi",
  "Kelayakan produksi",
] as const;

export type ChefSlot = {
  index: number;
  filled: boolean;
  scores?: DimensionScore[];
  average?: number;
  verdict?: Verdict;
  note?: string;
  suggestion?: string;
  enteredAt?: string;
};

export type Report = {
  scores: DimensionScore[];
  average: number;
  verdict: Verdict;
  verdictCount: { lanjut: number; sesuaikan: number; batalkan: number };
  fit: { label: "Temuan" | "Interpretasi" | "Tindakan"; body: string }[];
  notes: { dimension: string; body: string; chefs: number }[];
  publishedAt: string;
};

export type ValidationRecord = {
  id: string;
  code: string;
  product: string;
  category: string;
  /** UMKM account that owns the record. Drafts and demo history belong to the
   *  single seeded account; other businesses are demo neighbour records. */
  account: string;
  business: string;
  area: string;
  submittedAt: string;
  slaDue: string;
  courier: "Kurir instan" | "Kurir reguler";
  /** Send state. The visible status is derived by `effectiveStatus`, so a
   *  record can never claim "dinilai" with zero chef scores. */
  status: SubmissionStatus;
  photo: string;
  slots: ChefSlot[];
  report?: Report;
  /** Sort key for browser submissions; seeded records stay in their set order. */
  createdAt?: string;
};

export const statusOrder: SubmissionStatus[] = [
  "draf",
  "dikirim",
  "sampel-dikirim",
  "dinilai",
  "hasil-terbit",
];

function slots(count: number, scores?: number[][], verdicts?: Verdict[], date?: string): ChefSlot[] {
  return Array.from({ length: 5 }, (_, index) => {
    const row = scores?.[index];
    if (!row || !verdicts?.[index]) return { index: index + 1, filled: false };

    return {
      index: index + 1,
      filled: true,
      scores: dimensionNames.map((name, position) => ({ name, value: row[position] })),
      average: Math.round((row.reduce((sum, value) => sum + value, 0) / row.length) * 10) / 10,
      verdict: verdicts[index],
      enteredAt: date,
    };
  });
}

function judged(
  rows: number[][],
  verdicts: Verdict[],
  date: string,
  notes: string[],
): ChefSlot[] {
  return rows.map((row, index) => ({
    ...slots(5, [row], [verdicts[index]], date)[0],
    // slots() only fills the first position, so the slot index must come from
    // the chef's position here. Without this every filled slot claims index 1.
    index: index + 1,
    note: notes[index % notes.length],
  }));
}

const sambalReport: Report = {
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
  notes: [
    {
      dimension: "Konsistensi",
      body: "Batch kedua lebih pedas dan lebih berminyak dibanding batch pertama. Sulit dipakai sebagai produk dengan rasa yang dijanjikan di kemasan.",
      chefs: 2,
    },
    {
      dimension: "Tekstur",
      body: "Minyak terpisah di permukaan. Setelah diaduk teksturnya cukup, tapi kesan pertama terlalu berat.",
      chefs: 3,
    },
    {
      dimension: "Rasa",
      body: "Gurih dan manisnya seimbang. Level asin sudah pas untuk pendamping nasi, tidak perlu ditambah.",
      chefs: 3,
    },
    {
      dimension: "Penyajian",
      body: "Warna merahnya menarik dan konsisten antar wadah. Label dan tutup rapat membantu kesan rapi.",
      chefs: 4,
    },
  ],
  publishedAt: "27 Nov 2026",
};

const tahuReport: Report = {
  scores: [
    { name: "Rasa", value: 4.6 },
    { name: "Aroma", value: 4.2 },
    { name: "Tekstur", value: 4.4 },
    { name: "Penyajian", value: 4.0 },
    { name: "Konsistensi", value: 4.6 },
    { name: "Kelayakan produksi", value: 4.6 },
  ],
  average: 4.4,
  verdict: "Lanjut",
  verdictCount: { lanjut: 4, sesuaikan: 1, batalkan: 0 },
  fit: [
    {
      label: "Temuan",
      body: "Semua dimensi di atas 4,0. Tekstur tahu tetap kenyal setelah dicairkan, dan isi bakso tidak pecah saat digoreng ulang.",
    },
    {
      label: "Interpretasi",
      body: "Rasa stabil antar batch karena bumbu ditakar, bukan dikira-kira. Satu chef mencatat porsi isi bakso sedikit lebih kecil pada dua dari lima sampel.",
    },
    {
      label: "Tindakan",
      body: "Pertahankan takaran bumbu dan proses pengukusan. Samakan berat isi per tahu, lalu lanjutkan produksi rutin.",
    },
  ],
  notes: [
    {
      dimension: "Rasa",
      body: "Gurihnya kuat tanpa MSG berlebihan. Cocok dimakan langsung maupun sebagai isi sup.",
      chefs: 4,
    },
    {
      dimension: "Konsistensi",
      body: "Kelima sampel terasa dari batch yang sama. Ini yang paling menentukan rekomendasi lanjut.",
      chefs: 5,
    },
    {
      dimension: "Penyajian",
      body: "Kemasan vakum rapi, tapi tulisan cara penyajian terlalu kecil untuk dibaca cepat.",
      chefs: 1,
    },
  ],
  publishedAt: "13 Nov 2026",
};

const round1 = (value: number) => Math.round(value * 10) / 10;
const idNumber = (value: number) => value.toFixed(1).replace(".", ",");

const interpretation: Record<string, string> = {
  Rasa: "Selisih rasa biasanya berasal dari takaran bumbu yang berubah antar batch, bukan dari resepnya.",
  Aroma: "Aroma yang melemah menandakan bahan disimpan terlalu lama atau dipanaskan terlalu lama.",
  Tekstur: "Tekstur yang tidak seragam menandakan suhu atau waktu masak belum tetap antar batch.",
  Penyajian: "Penilaian penyajian turun saat porsi, warna, atau label tidak seragam antar wadah.",
  Konsistensi: "Skor konsistensi rendah berarti produk belum bisa menjanjikan rasa yang sama di setiap batch.",
  "Kelayakan produksi": "Kelayakan produksi rendah berarti kapasitas harian dan daya simpan belum aman untuk produksi rutin.",
};

const action: Record<string, string> = {
  Rasa: "Timbang bumbu inti per batch dan catat beratnya sebelum produksi berikutnya.",
  Aroma: "Simpan bahan aroma di wadah tertutup dan masukkan di akhir pemasakan.",
  Tekstur: "Tetapkan suhu dan waktu masak, lalu uji dua batch berturut-turut.",
  Penyajian: "Samakan porsi dan warna antar wadah, lalu perbesar ukuran tulisan pada label.",
  Konsistensi: "Takar bahan dengan timbangan, bukan dikira-kira, lalu bandingkan dua batch.",
  "Kelayakan produksi": "Hitung ulang kapasitas harian dan waktu simpan sebelum produksi rutin.",
};

const umkm = demoAccounts.umkm;

const baseRecords: ValidationRecord[] = [
  {
    id: "p-2401",
    code: "VLD-2401",
    product: "Sambal bawang kemasan 150 ml",
    category: "Saus & sambal",
    account: umkm.email,
    business: umkm.business,
    area: "Pondok Aren",
    submittedAt: "18 Nov 2026",
    slaDue: "27 Nov 2026",
    courier: "Kurir instan",
    status: "hasil-terbit",
    photo: "/produk/sambal-bawang.jpg",
    slots: judged(
      [
        [4.5, 4, 3.5, 4, 3, 5],
        [4.5, 4, 3.5, 4.5, 3, 4.5],
        [4, 4, 3.5, 4, 3.5, 4.5],
        [4.5, 4, 4, 4.5, 3.5, 4.5],
        [4, 4, 3, 4, 3, 4.5],
      ],
      ["Sesuaikan", "Sesuaikan", "Sesuaikan", "Lanjut", "Batalkan"],
      "24 Nov 2026",
      [
        "Pedasnya lebih tinggi dari batch pertama. Aroma bawang sudah pas.",
        "Minyak terpisah di permukaan, perlu diaduk dulu sebelum dipakai.",
        "Gurih seimbang, asin tidak berlebihan.",
        "Warna dan kemasan rapi, konsisten antar wadah.",
        "Setelah dibuka, aroma berubah lebih cepat dari yang saya harapkan.",
      ],
    ),
    report: sambalReport,
  },
  {
    id: "p-2405",
    code: "VLD-2405",
    product: "Keripik pisang pedas manis",
    category: "Snack kering",
    account: umkm.email,
    business: umkm.business,
    area: "Pondok Aren",
    submittedAt: "02 Des 2026",
    slaDue: "11 Des 2026",
    courier: "Kurir reguler",
    status: "dinilai",
    photo: "/produk/keripik-pisang.jpg",
    slots: [
      ...judged(
        [
          [4, 4, 5, 4, 4, 4],
          [4, 3, 5, 4, 4, 4],
          [4, 4, 4, 3, 4, 4],
        ],
        ["Lanjut", "Lanjut", "Sesuaikan"],
        "04 Des 2026",
        [
          "Renyah dan manisnya tidak berlebihan. Pedas datang belakangan.",
          "Aroma pisang masih terasa. Bumbu tidak menggumpal di dasar kemasan.",
          "Beberapa keping lebih tebal dan kurang renyah di tengah.",
        ],
      ),
      { index: 4, filled: false },
      { index: 5, filled: false },
    ],
  },
  {
    id: "p-2404",
    code: "VLD-2404",
    product: "Es kopi susu gula aren",
    category: "Minuman",
    account: umkm.email,
    business: umkm.business,
    area: "Pondok Aren",
    submittedAt: "01 Des 2026",
    slaDue: "10 Des 2026",
    courier: "Kurir instan",
    status: "sampel-dikirim",
    photo: "/produk/es-kopi-susu.jpg",
    slots: slots(0),
  },
  {
    id: "p-2403",
    code: "VLD-2403",
    product: "Roti sobek cokelat keju",
    category: "Bakery",
    account: umkm.email,
    business: umkm.business,
    area: "Pondok Aren",
    submittedAt: "28 Nov 2026",
    slaDue: "07 Des 2026",
    courier: "Kurir reguler",
    status: "dikirim",
    photo: "/produk/roti-sobek.jpg",
    slots: slots(0),
  },
  {
    id: "p-2406",
    code: "Draf",
    product: "Ayam geprek sambal matah",
    category: "Lauk siap saji",
    account: umkm.email,
    business: umkm.business,
    area: "Pondok Aren",
    submittedAt: "Belum dikirim",
    slaDue: "—",
    courier: "Kurir instan",
    status: "draf",
    photo: "/produk/produk-baru.jpg",
    slots: slots(0),
  },
  {
    id: "p-2410",
    code: "VLD-2410",
    product: "Nasi uduk frozen 300 g",
    category: "Frozen food",
    account: umkm.email,
    business: umkm.business,
    area: "Pondok Aren",
    submittedAt: "05 Des 2026",
    slaDue: "14 Des 2026",
    courier: "Kurir instan",
    status: "dinilai",
    photo: "/produk/nasi-uduk.jpg",
    slots: [
      ...judged(
        [[4, 4, 3, 4, 4, 3]],
        ["Sesuaikan"],
        "06 Des 2026",
        ["Setelah dikukus ulang, nasi sedikit lembek dan aroma pandan berkurang."],
      ),
      { index: 2, filled: false },
      { index: 3, filled: false },
      { index: 4, filled: false },
      { index: 5, filled: false },
    ],
  },
  {
    id: "p-2312",
    code: "VLD-2312",
    product: "Tahu bakso frozen 500 g",
    category: "Frozen food",
    account: umkm.email,
    business: umkm.business,
    area: "Pondok Aren",
    submittedAt: "04 Nov 2026",
    slaDue: "13 Nov 2026",
    courier: "Kurir reguler",
    status: "hasil-terbit",
    photo: "/produk/tahu-bakso.jpg",
    slots: judged(
      [
        [4.5, 4, 4.5, 4, 4.5, 4.5],
        [4.5, 4.5, 4.5, 4, 5, 4.5],
        [4.5, 4, 4.5, 4, 4.5, 4.5],
        [4.5, 4, 4, 4, 4.5, 4.5],
        [5, 4.5, 4.5, 4, 4.5, 4.5],
      ],
      ["Lanjut", "Lanjut", "Lanjut", "Lanjut", "Sesuaikan"],
      "10 Nov 2026",
      [
        "Gurih kuat tanpa MSG berlebihan, cocok untuk isi sup.",
        "Kelima sampel terasa dari batch yang sama.",
        "Tekstur tetap kenyal setelah dicairkan.",
        "Kemasan vakum rapi, tulisan penyajian terlalu kecil.",
        "Isi bakso sedikit lebih kecil di dua dari lima potong.",
      ],
    ),
    report: tahuReport,
  },
  {
    id: "p-2407",
    code: "VLD-2407",
    product: "Ayam geprek sambal bawang",
    category: "Lauk siap saji",
    account: "lain",
    business: "Ayam Geprek Pak Kumis",
    area: "Pamulang",
    submittedAt: "06 Des 2026",
    slaDue: "15 Des 2026",
    courier: "Kurir instan",
    status: "dinilai",
    photo: "/produk/ayam-geprek-bawang.jpg",
    slots: [
      ...judged(
        [
          [4, 4, 3, 4, 4, 3],
          [4, 3, 4, 3, 4, 4],
        ],
        ["Sesuaikan", "Sesuaikan"],
        "06 Des 2026",
        [
          "Sambal bawang segar dan wangi. Ayam agak kering di bagian luar.",
          "Rasa pedas pas. Porsi sambal sedikit untuk ukuran satu porsi ayam.",
        ],
      ),
      { index: 3, filled: false },
      { index: 4, filled: false },
      { index: 5, filled: false },
    ],
  },
  {
    id: "p-2408",
    code: "VLD-2408",
    product: "Brownies kukus lapis keju",
    category: "Bakery",
    account: "lain",
    business: "Kedai Nusa",
    area: "Ciputat",
    submittedAt: "07 Des 2026",
    slaDue: "16 Des 2026",
    courier: "Kurir reguler",
    status: "sampel-dikirim",
    photo: "/produk/brownies.jpg",
    slots: slots(0),
  },
  {
    id: "p-2409",
    code: "VLD-2409",
    product: "Peyek kacang pedas",
    category: "Snack kering",
    account: "lain",
    business: "Bu Tini Snack",
    area: "Serpong",
    submittedAt: "03 Des 2026",
    slaDue: "11 Des 2026",
    courier: "Kurir reguler",
    status: "hasil-terbit",
    photo: "/produk/peyek.jpg",
    slots: judged(
      [
        [5, 4, 5, 4, 5, 5],
        [4, 5, 5, 4, 5, 4],
        [5, 4, 4, 5, 4, 5],
        [4, 5, 5, 4, 4, 5],
        [4, 4, 4, 4, 5, 4],
      ],
      ["Lanjut", "Lanjut", "Lanjut", "Lanjut", "Sesuaikan"],
      "04 Des 2026",
      [
        "Renyah dan tidak berminyak. Kacangnya masih utuh, tidak berbau tengik.",
        "Aroma kacang kuat. Level pedas konsisten di tiga keping.",
        "Kemasan rapat, peyek tidak banyak pecah saat dikirim.",
        "Gurihnya seimbang, tidak terlalu asin untuk dimakan tanpa pendamping.",
        "Sebagian keping lebih tebal dan terasa keras di tengah.",
      ],
    ),
  },
  {
    id: "p-2412",
    code: "VLD-2412",
    product: "Keripik singkong balado",
    category: "Snack kering",
    account: "lain",
    business: "Camilan Bu Yati",
    area: "Ciputat Timur",
    submittedAt: "02 Des 2026",
    slaDue: "10 Des 2026",
    courier: "Kurir reguler",
    status: "dinilai",
    photo: "/produk/keripik-singkong.jpg",
    slots: [
      ...judged(
        [
          [4, 4, 5, 4, 4, 4],
          [4, 3, 5, 4, 4, 4],
          [4, 4, 4, 3, 4, 4],
        ],
        ["Lanjut", "Lanjut", "Sesuaikan"],
        "03 Des 2026",
        [
          "Renyah dan manisnya tidak berlebihan. Pedas datang belakangan.",
          "Bumbu tidak menggumpal di dasar kemasan.",
          "Beberapa keping lebih tebal dan kurang renyah.",
        ],
      ),
      { index: 4, filled: false },
      { index: 5, filled: false },
    ],
  },
  {
    id: "p-2411",
    code: "VLD-2411",
    product: "Kopi susu literan 1 L",
    category: "Minuman",
    account: "lain",
    business: "Kopi Rembulan",
    area: "Setu",
    submittedAt: "07 Des 2026",
    slaDue: "16 Des 2026",
    courier: "Kurir instan",
    status: "dikirim",
    photo: "/produk/kopi-literan.jpg",
    slots: slots(0),
  },
  {
    id: "p-2413",
    code: "VLD-2413",
    product: "Sambal terasi kemasan 200 ml",
    category: "Saus & sambal",
    account: "lain",
    business: "Sambal Bu Yanti",
    area: "Serpong Utara",
    submittedAt: "18 Nov 2026",
    slaDue: "27 Nov 2026",
    courier: "Kurir instan",
    status: "hasil-terbit",
    photo: "/produk/sambal-terasi.jpg",
    slots: judged(
      [
        [4.5, 4, 4, 4.5, 4, 4.5],
        [4.5, 4.5, 4, 4, 4, 4.5],
        [4, 4, 4.5, 4, 4.5, 4],
        [4.5, 4, 4, 4.5, 4, 4.5],
        [4.5, 4, 4.5, 4, 4, 4],
      ],
      ["Lanjut", "Lanjut", "Lanjut", "Lanjut", "Lanjut"],
      "24 Nov 2026",
      [
        "Aroma terasi kuat tapi tidak menusuk. Asinnya terkendali.",
        "Tekstur halus dan mudah diaduk.",
        "Warna konsisten, kemasan rapi.",
        "Pedasnya stabil di lima sampel.",
        "Cocok untuk pendamping ikan goreng.",
      ],
    ),
  },
];

/**
 * Seed records, with a report attached to every set that already has five chef
 * scores. The curated reports stay as written; the rest are assembled from the
 * slots so a finished record never sits at "dinilai" without a readable result.
 */
export const seedRecords: ValidationRecord[] = baseRecords.map((record) =>
  record.report || filledCount(record) < 5
    ? record
    : { ...record, report: buildReport(record.slots, record.slaDue) },
);

export function filledCount(record: { slots: ChefSlot[] }) {
  return record.slots.filter((slot) => slot.filled).length;
}

export function isComplete(record: { slots: ChefSlot[] }) {
  return filledCount(record) === 5;
}

/**
 * Report assembled from the five chef slots. Used for demo records that were
 * finished without a hand-written report, and published automatically when the
 * fifth slot is saved.
 */
export function buildReport(slots: ChefSlot[], publishedAt: string): Report {
  const filled = slots.filter((slot) => slot.filled && slot.scores && slot.scores.length > 0);

  const scores: DimensionScore[] = dimensionNames.map((name) => {
    const values = filled.map(
      (slot) => slot.scores?.find((score) => score.name === name)?.value ?? 0,
    );
    return { name, value: round1(values.reduce((sum, value) => sum + value, 0) / values.length) };
  });

  const average = round1(
    scores.reduce((sum, score) => sum + score.value, 0) / scores.length,
  );

  const verdictCount = {
    lanjut: filled.filter((slot) => slot.verdict === "Lanjut").length,
    sesuaikan: filled.filter((slot) => slot.verdict === "Sesuaikan").length,
    batalkan: filled.filter((slot) => slot.verdict === "Batalkan").length,
  };

  const verdict: Verdict =
    verdictCount.lanjut >= verdictCount.sesuaikan && verdictCount.lanjut >= verdictCount.batalkan
      ? "Lanjut"
      : verdictCount.sesuaikan >= verdictCount.batalkan
        ? "Sesuaikan"
        : "Batalkan";

  const ranked = [...scores].sort((a, b) => a.value - b.value);
  const lowest = ranked[0];
  const highest = ranked[ranked.length - 1];

  const noteEntries = ranked.flatMap((dimension) => {
    const matches = filled
      .map((slot) => ({
        slot,
        value: slot.scores?.find((score) => score.name === dimension.name)?.value ?? 0,
      }))
      .filter((entry) => entry.value <= 3 && entry.slot.note?.trim());

    if (matches.length === 0) return [];

    return [
      {
        dimension: dimension.name,
        body: matches[0].slot.note!.trim(),
        chefs: matches.length,
      },
    ];
  });

  const notes =
    noteEntries.length > 0
      ? noteEntries.slice(0, 4)
      : [
          {
            dimension: highest.name,
            body:
              filled[0]?.note?.trim() ??
              "Semua dimensi dinilai di atas 3. Pertahankan takaran dan proses yang sekarang.",
            chefs: filled.length,
          },
        ];

  return {
    scores,
    average,
    verdict,
    verdictCount,
    fit: [
      {
        label: "Temuan",
        body: `${highest.name} tertinggi (${idNumber(highest.value)}), ${lowest.name} terendah (${idNumber(lowest.value)}). ${filled.length} chef menilai sampel yang sama tanpa melihat skor chef lain.`,
      },
      {
        label: "Interpretasi",
        body:
          interpretation[lowest.name] ??
          "Selisih antar batch menunjukkan proses produksi belum sepenuhnya tetap.",
      },
      {
        label: "Tindakan",
        body:
          action[lowest.name] ??
          "Catat takaran dan waktu proses, lalu uji ulang dua batch sebelum produksi rutin.",
      },
    ],
    notes,
    publishedAt,
  };
}

/**
 * The status shown to people. A record cannot read "dinilai" while every chef
 * slot is empty, and a record whose five scores are in stays "dinilai" until
 * its report exists.
 */
export function effectiveStatus(record: ValidationRecord): SubmissionStatus {
  if (record.status === "draf") return "draf";
  if (record.report) return "hasil-terbit";

  const done = filledCount(record);
  if (done > 0) return "dinilai";
  return record.status;
}
