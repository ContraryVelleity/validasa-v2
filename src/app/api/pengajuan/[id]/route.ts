import { dimensionNames, type ChefSlot } from "@/lib/admin";
import { saveSlot } from "@/lib/records.server";
import type { Verdict } from "@/lib/records";
import { StorageUnavailableError } from "@/lib/store";

const verdicts = new Set<Verdict>(["Lanjut", "Sesuaikan", "Batalkan"]);

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  let body: Record<string, unknown>;

  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Data penilaian tidak terbaca." }, { status: 400 });
  }

  const index = Number(body.index);
  const scores = body.scores;
  const verdict = body.verdict;
  const note = typeof body.note === "string" ? body.note.trim() : "";
  const suggestion = typeof body.suggestion === "string" ? body.suggestion.trim() : "";

  if (!Number.isInteger(index) || index < 1 || index > 5) {
    return Response.json({ error: "Slot penilaian tidak dikenal." }, { status: 422 });
  }

  if (!Array.isArray(scores) || scores.length !== dimensionNames.length) {
    return Response.json({ error: "Skor enam dimensi belum lengkap." }, { status: 422 });
  }

  const values = scores.map((value) => Number(value));
  if (values.some((value) => !Number.isInteger(value) || value < 1 || value > 5)) {
    return Response.json({ error: "Skor harus 1 sampai 5." }, { status: 422 });
  }

  if (typeof verdict !== "string" || !verdicts.has(verdict as Verdict)) {
    return Response.json({ error: "Rekomendasi belum dipilih." }, { status: 422 });
  }

  if (!note) {
    return Response.json({ error: "Catatan wajib diisi." }, { status: 422 });
  }

  const slot: ChefSlot = {
    index,
    filled: true,
    scores: dimensionNames.map((name, position) => ({ name, value: values[position] })),
    average: Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 10) / 10,
    verdict: verdict as Verdict,
    note,
    suggestion: suggestion || undefined,
    enteredAt: "Hari ini",
  };

  let record;
  try {
    record = await saveSlot(id, slot);
  } catch (error) {
    if (error instanceof StorageUnavailableError) {
      console.error("[validasa] penilaian tidak tersimpan: penyimpanan belum siap");
      return Response.json(
        { error: "Penilaian belum bisa disimpan. Coba lagi beberapa saat lagi." },
        { status: 503 },
      );
    }

    console.error("[validasa] penilaian gagal disimpan", error);
    return Response.json(
      { error: "Penilaian belum bisa disimpan. Coba lagi." },
      { status: 500 },
    );
  }

  if (!record) {
    return Response.json({ error: "Pengajuan tidak ditemukan." }, { status: 404 });
  }

  return Response.json({ saved: true, filled: record.slots.filter((entry) => entry.filled).length });
}
