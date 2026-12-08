import { createRecord, type NewRecordInput } from "@/lib/records.server";
import { StorageUnavailableError } from "@/lib/store";

type Body = Partial<NewRecordInput>;

const categories = new Set([
  "Saus & sambal",
  "Snack kering",
  "Bakery",
  "Minuman",
  "Lauk siap saji",
  "Frozen food",
  "Makanan berat",
  "Lainnya",
]);

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: Body;

  try {
    body = (await request.json()) as Body;
  } catch {
    return Response.json({ error: "Isian tidak terbaca." }, { status: 400 });
  }

  const product = text(body.product);
  const category = text(body.category);
  const taste = text(body.taste);
  const ingredients = text(body.ingredients);
  const address = text(body.address);
  const courier = body.courier === "reguler" ? "reguler" : body.courier === "instan" ? "instan" : null;

  if (!product || !taste || !ingredients || !address || !courier || !categories.has(category)) {
    return Response.json({ error: "Isian wajib belum lengkap." }, { status: 422 });
  }

  if (product.length > 120 || taste.length > 400 || ingredients.length > 400) {
    return Response.json({ error: "Teks terlalu panjang." }, { status: 422 });
  }

  let record;
  try {
    record = await createRecord({
      product,
      category,
      taste,
      ingredients,
      target: text(body.target),
      courier,
      address,
      photoData: typeof body.photoData === "string" ? body.photoData : undefined,
    });
  } catch (error) {
    if (error instanceof StorageUnavailableError) {
      console.error("[validasa] pengajuan tidak tersimpan: penyimpanan belum siap");
      return Response.json(
        { error: "Pengajuan belum bisa disimpan. Coba lagi beberapa saat lagi." },
        { status: 503 },
      );
    }

    console.error("[validasa] pengajuan gagal dibuat", error);
    return Response.json(
      { error: "Pengajuan belum bisa dikirim. Coba lagi." },
      { status: 500 },
    );
  }

  return Response.json(
    {
      id: record.id,
      code: record.code,
      product: record.product,
      courier: record.courier,
      photo: record.photo,
    },
    { status: 201 },
  );
}
