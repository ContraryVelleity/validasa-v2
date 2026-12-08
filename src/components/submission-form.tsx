"use client";

import { useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Delete02Icon,
  Image01Icon,
  InformationCircleIcon,
  Money01Icon,
  Package01Icon,
  Tag01Icon,
  TruckDeliveryIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Field, TextArea } from "@/components/form";

type Values = {
  product: string;
  category: string;
  taste: string;
  ingredients: string;
  target: string;
};

type Errors = Partial<Record<keyof Values | "photo" | "courier" | "address", string>>;

const initial: Values = {
  product: "",
  category: "",
  taste: "",
  ingredients: "",
  target: "",
};

const categories = [
  "Saus & sambal",
  "Snack kering",
  "Bakery",
  "Minuman",
  "Lauk siap saji",
  "Frozen food",
  "Makanan berat",
  "Lainnya",
];

const couriers = [
  {
    id: "instan",
    label: "Kurir instan",
    detail: "Tiba di dapur validasi hari yang sama",
    estimate: "1 hari",
    fee: "Ongkir ditanggung UMKM",
  },
  {
    id: "reguler",
    label: "Kurir reguler",
    detail: "Dijemput satu kali, dikirim bersama sampel lain",
    estimate: "2–3 hari",
    fee: "Ongkir ditanggung UMKM",
  },
] as const;

const PRICE = 30000;

function rupiah(value: number) {
  return "Rp " + value.toLocaleString("id-ID");
}

function validate(values: Values, photo: string | null, courier: string, address: string): Errors {
  const errors: Errors = {};

  if (!values.product.trim()) errors.product = "Nama produk wajib diisi.";
  if (!values.category) errors.category = "Pilih kategori produk.";
  if (!values.taste.trim()) errors.taste = "Jelaskan rasa produk dalam satu atau dua kalimat.";
  if (!values.ingredients.trim()) errors.ingredients = "Bahan utama perlu dicantumkan untuk catatan chef.";
  if (!photo) errors.photo = "Foto produk wajib diunggah.";
  if (!courier) errors.courier = "Pilih cara mengirim sampel.";
  if (!address.trim()) errors.address = "Alamat penjemputan sampel wajib diisi.";

  return errors;
}

type Sent = {
  id: string;
  code: string;
  product: string;
  courier: "Kurir instan" | "Kurir reguler";
  photo: string;
};

export function SubmissionForm({ free }: { free: boolean }) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(initial);
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState("");
  const [courier, setCourier] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState<Sent | null>(null);
  const [wasFree, setWasFree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sendError, setSendError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  const update = (key: keyof Values) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [key]: event.target.value };
    setValues(next);
    if (attempted) setErrors(validate(next, photo, courier, address));
  };

  const onPhoto = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, photo: "Berkas harus berupa gambar JPG, PNG, atau WebP." }));
      return;
    }

    if (file.size > 12 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, photo: "Ukuran gambar maksimal 12 MB." }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(typeof reader.result === "string" ? reader.result : null);
      setPhotoName(file.name);
      setErrors((prev) => ({ ...prev, photo: undefined }));
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setPhoto(null);
    setPhotoName("");
    if (fileInput.current) fileInput.current.value = "";
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setSendError("");

    const found = validate(values, photo, courier, address);
    setErrors(found);

    if (Object.keys(found).length > 0 || !photo) {
      const first = document.querySelector<HTMLElement>(`[data-field="${Object.keys(found)[0]}"]`);
      first?.scrollIntoView({ block: "center" });
      first?.querySelector<HTMLElement>("input, select, textarea, button")?.focus({ preventScroll: true });
      return;
    }

    setBusy(true);

    try {
      const response = await fetch("/api/pengajuan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          product: values.product.trim(),
          category: values.category,
          taste: values.taste.trim(),
          ingredients: values.ingredients.trim(),
          target: values.target.trim(),
          courier: courier === "reguler" ? "reguler" : "instan",
          address: address.trim(),
          photoData: photo,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "Pengajuan belum bisa dikirim.");
      }

      const sent = (await response.json()) as Sent;
      setWasFree(free);
      setSubmitted(sent);
      router.refresh();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setSendError(
        error instanceof Error ? error.message : "Pengajuan belum bisa dikirim. Coba lagi.",
      );
    } finally {
      setBusy(false);
    }
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-[34rem] rounded-xl border border-line bg-surface px-5 py-8 text-center sm:px-8">
        <div className="mx-auto aspect-[3/2] w-full max-w-[20rem] overflow-hidden rounded-lg border border-line bg-canvas">
          <Image
            src={submitted.photo}
            alt={`Foto ${submitted.product}`}
            width={640}
            height={427}
            sizes="320px"
            className="h-full w-full object-cover"
          />
        </div>

        <span className="mx-auto mt-5 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-canvas">
          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={20} aria-hidden />
        </span>
        <h2 className="mt-4 text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">
          Pengajuan terkirim.
        </h2>
        <p className="mx-auto mt-2 max-w-[38ch] text-[13px] leading-relaxed text-ink-soft">
          Kode pengajuan <span className="font-mono text-ink">{submitted.code}</span>. Tim VALIDASA
          menghubungi lewat WhatsApp untuk mengatur penjemputan sampel.
        </p>

        <dl className="mt-5 divide-y divide-line-soft border-y border-line-soft text-left">
          <div className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-[12.5px] text-ink-soft">Produk</dt>
            <dd className="truncate text-[12.5px] font-medium text-ink">{submitted.product}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-[12.5px] text-ink-soft">Pengiriman</dt>
            <dd className="text-[12.5px] font-medium text-ink">
              {submitted.courier}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-[12.5px] text-ink-soft">Biaya</dt>
            <dd className="text-[12.5px] font-medium text-ink">
              {wasFree ? "Gratis · pengajuan pertama" : `${rupiah(PRICE)} · lewat QRIS`}
            </dd>
          </div>
        </dl>

        {wasFree ? null : (
          <div className="mt-4 rounded-lg border border-line bg-canvas px-3.5 py-3 text-left">
            <p className="text-[12px] leading-relaxed text-ink-soft">
              Selesaikan pembayaran {rupiah(PRICE)} lewat QRIS. Sampel masuk antrean
              penjemputan setelah pembayaran dikonfirmasi.
            </p>
            <Link
              href="/pembayaran"
              className="group mt-1.5 inline-flex items-center gap-1 text-[12px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Cara bayar dengan QRIS
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={12}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>
        )}

        <div className="mt-5 flex flex-col gap-2">
          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-full bg-ink px-5 text-[13px] font-medium text-canvas transition-colors hover:bg-ink/85"
          >
            Lihat di dashboard
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setValues(initial);
              setCourier("");
              setAddress("");
              setAttempted(false);
              setErrors({});
              removePhoto();
            }}
            className="text-[12.5px] text-ink-soft underline decoration-line underline-offset-4 hover:text-ink"
          >
            Ajukan produk lain
          </button>
        </div>
      </div>
    );
  }

  const errorList = Object.values(errors).filter(Boolean) as string[];

  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="min-w-0 space-y-6">
        {attempted && errorList.length > 0 ? (
          <div
            role="alert"
            className="rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-[12.5px] text-accent-ink"
          >
            <p className="font-medium">
              {errorList.length} isian perlu diperbaiki sebelum pengajuan bisa dikirim.
            </p>
          </div>
        ) : null}

        <fieldset className="rounded-xl border border-line bg-surface">
          <legend className="sr-only">Data produk</legend>
          <div className="border-b border-line px-4 py-3 sm:px-5">
            <p className="text-[13px] font-semibold text-ink">Produk yang diuji</p>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-faint">
              Satu pengajuan untuk satu produk dan satu sampel.
            </p>
          </div>

          <div className="space-y-4 px-4 py-4 sm:px-5">
            <div data-field="product">
              <Field
                label="Nama produk"
                name="product"
                required
                placeholder="Contoh: Sambal bawang kemasan 150 ml"
                value={values.product}
                onChange={update("product")}
                error={errors.product}
                icon={Package01Icon}
              />
            </div>

            <div data-field="category">
              <label htmlFor="field-category" className="text-[13px] font-medium text-ink">
                Kategori
              </label>
              <div className="relative mt-1.5">
                <select
                  id="field-category"
                  name="category"
                  value={values.category}
                  onChange={(event) => {
                    const next = { ...values, category: event.target.value };
                    setValues(next);
                    if (attempted) setErrors(validate(next, photo, courier, address));
                  }}
                  aria-invalid={errors.category ? true : undefined}
                  aria-describedby={errors.category ? "field-category-error" : undefined}
                  className={`h-10 w-full appearance-none rounded-lg border bg-surface pl-9 pr-9 text-[14px] text-ink transition-colors focus:border-ink ${
                    errors.category ? "border-accent" : "border-line"
                  }`}
                >
                  <option value="">Pilih kategori</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <HugeiconsIcon
                  icon={Tag01Icon}
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
                  aria-hidden
                />
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  size={13}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint"
                  aria-hidden
                />
              </div>
              {errors.category ? (
                <p id="field-category-error" className="mt-1.5 text-[12px] text-accent-ink">
                  {errors.category}
                </p>
              ) : null}
            </div>

            <div data-field="taste">
              <TextArea
                label="Rasa yang ingin diuji"
                name="taste"
                required
                rows={3}
                maxLength={240}
                placeholder="Contoh: Pedas sedang dengan gurih bawang goreng, cenderung manis di akhir."
                value={values.taste}
                onChange={update("taste")}
                error={errors.taste}
              />
            </div>

            <div data-field="ingredients">
              <TextArea
                label="Bahan utama"
                name="ingredients"
                required
                rows={2}
                maxLength={200}
                placeholder="Contoh: Cabai merah, bawang merah, bawang putih, minyak kelapa, gula, garam."
                value={values.ingredients}
                onChange={update("ingredients")}
                error={errors.ingredients}
              />
            </div>

            <div data-field="target">
              <Field
                label="Target pembeli"
                name="target"
                placeholder="Contoh: Keluarga, pekerja kantor, anak kos"
                value={values.target}
                onChange={update("target")}
                error={errors.target}
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-xl border border-line bg-surface">
          <legend className="sr-only">Foto produk</legend>
          <div className="border-b border-line px-4 py-3 sm:px-5">
            <p className="text-[13px] font-semibold text-ink">Foto produk</p>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-faint">
              Satu foto, tampak atas atau samping. JPG atau PNG, maksimal 5 MB.
            </p>
          </div>

          <div className="px-4 py-4 sm:px-5">
            <div data-field="photo">
              {photo ? (
                <div className="flex items-center gap-3 rounded-lg border border-line bg-canvas p-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo}
                    alt={`Pratinjau foto ${photoName}`}
                    className="h-16 w-16 shrink-0 rounded-md border border-line object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12.5px] font-medium text-ink">{photoName}</p>
                    <p className="mt-0.5 text-[11px] text-ink-faint">Foto siap diunggah</p>
                  </div>
                  <button
                    type="button"
                    onClick={removePhoto}
                    aria-label="Hapus foto"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-ink-faint transition-colors hover:bg-line-soft hover:text-ink"
                  >
                    <HugeiconsIcon icon={Delete02Icon} size={15} aria-hidden />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="field-photo-file"
                  className={`flex cursor-pointer flex-col items-center rounded-lg border border-dashed px-4 py-7 text-center transition-colors hover:border-ink-faint ${
                    errors.photo ? "border-accent bg-accent-soft/40" : "border-line bg-canvas"
                  }`}
                >
                  <HugeiconsIcon icon={Image01Icon} size={20} className="text-ink-faint" aria-hidden />
                  <span className="mt-2 text-[12.5px] font-medium text-ink">
                    Pilih foto produk
                  </span>
                  <span className="mt-0.5 text-[11.5px] text-ink-faint">
                    Foto wajib, dipakai chef untuk menilai penyajian
                  </span>
                </label>
              )}

              <input
                ref={fileInput}
                id="field-photo-file"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={onPhoto}
                className="sr-only"
                aria-describedby={errors.photo ? "field-photo-error" : undefined}
              />

              {errors.photo ? (
                <p id="field-photo-error" className="mt-1.5 text-[12px] text-accent-ink">
                  {errors.photo}
                </p>
              ) : null}
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-xl border border-line bg-surface">
          <legend className="sr-only">Pengiriman sampel</legend>
          <div className="border-b border-line px-4 py-3 sm:px-5">
            <p className="text-[13px] font-semibold text-ink">Kirim sampel</p>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-faint">
              Sampel 1 porsi besar atau 2 porsi kecil. Ongkir ditanggung UMKM.
            </p>
          </div>

          <div className="px-4 py-4 sm:px-5">
            <div data-field="courier" role="radiogroup" aria-label="Cara pengiriman sampel" className="grid gap-2 sm:grid-cols-2">
              {couriers.map((entry) => {
                const active = courier === entry.id;
                return (
                  <label
                    key={entry.id}
                    className={`flex cursor-pointer gap-2.5 rounded-lg border p-3 transition-colors ${
                      active
                        ? "border-ink bg-canvas"
                        : "border-line bg-canvas hover:border-ink-faint"
                    }`}
                  >
                    <input
                      type="radio"
                      name="courier"
                      value={entry.id}
                      checked={active}
                      onChange={() => {
                        setCourier(entry.id);
                        if (attempted) setErrors(validate(values, photo, entry.id, address));
                      }}
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-ink"
                    />
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-[12.5px] font-medium text-ink">
                        <HugeiconsIcon icon={TruckDeliveryIcon} size={13} className="text-ink-faint" aria-hidden />
                        {entry.label}
                      </span>
                      <span className="mt-1 block text-[11.5px] leading-relaxed text-ink-soft">
                        {entry.detail}
                      </span>
                      <span className="mt-1.5 block font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-faint">
                        {entry.estimate} · {entry.fee}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.courier ? (
              <p className="mt-1.5 text-[12px] text-accent-ink">{errors.courier}</p>
            ) : null}

            <div className="mt-4" data-field="address">
              <TextArea
                label="Alamat penjemputan"
                name="address"
                required
                rows={2}
                maxLength={200}
                hint="Tangerang Selatan"
                placeholder="Nama jalan, nomor rumah, kelurahan, kecamatan"
                value={address}
                onChange={(event) => {
                  setAddress(event.target.value);
                  if (attempted) setErrors(validate(values, photo, courier, event.target.value));
                }}
                error={errors.address}
              />
            </div>
          </div>
        </fieldset>
      </div>

      <aside className="lg:sticky lg:top-20">
        <div className="rounded-xl border border-line bg-surface">
          <div className="border-b border-line px-4 py-3">
            <p className="text-[13px] font-semibold text-ink">Ringkasan biaya</p>
          </div>

          <dl className="divide-y divide-line-soft px-4">
            <div className="flex items-baseline justify-between gap-3 py-2.5">
              <dt className="text-[12.5px] text-ink-soft">Biaya validasi</dt>
              <dd
                className={`text-[12.5px] tabular-nums ${
                  free ? "text-ink-faint line-through" : "font-medium text-ink"
                }`}
              >
                {rupiah(PRICE)}
              </dd>
            </div>
            {free ? (
              <div className="flex items-baseline justify-between gap-3 py-2.5">
                <dt className="text-[12.5px] text-ink-soft">Pengajuan pertama</dt>
                <dd className="text-[12.5px] font-medium text-ink">Gratis</dd>
              </div>
            ) : null}
            <div className="flex items-baseline justify-between gap-3 py-2.5">
              <dt className="text-[12.5px] text-ink-soft">Ongkir sampel</dt>
              <dd className="text-[12.5px] font-medium text-ink">Ditanggung kamu</dd>
            </div>
          </dl>

          <div className="flex items-baseline justify-between gap-3 border-t border-line px-4 py-3">
            <p className="text-[12.5px] font-medium text-ink">Total sekarang</p>
            <p className="text-[1.1rem] font-semibold tabular-nums text-ink">
              {free ? "Rp 0" : rupiah(PRICE)}
            </p>
          </div>

          <div className="px-4 pb-4">
            <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-faint">
              <HugeiconsIcon icon={Money01Icon} size={12} className="mt-0.5 shrink-0" aria-hidden />
              {free
                ? "Pengajuan berikutnya Rp 30.000 per produk. Pembayaran setelah pengajuan dikonfirmasi, bukan di muka."
                : "Pembayaran Rp 30.000 dilakukan setelah pengajuan dikonfirmasi, bukan di muka."}
            </p>
            <Link
              href="/pembayaran"
              className="group mt-2 inline-flex items-center gap-1 text-[11.5px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Cara bayar dengan QRIS
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={12}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-line bg-surface px-4 py-3">
          <p className="flex items-center gap-1.5 text-[11.5px] font-medium text-ink">
            <HugeiconsIcon icon={InformationCircleIcon} size={13} className="text-ink-faint" aria-hidden />
            Setelah dikirim
          </p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-soft">
            Isian terkunci karena sampel masuk antrean penjemputan. Laporan terbit
            paling lama 7 hari kerja sejak kelima penilaian masuk.
          </p>
        </div>

        <div className="mt-3 flex flex-col gap-2">
          {sendError ? (
            <p role="alert" className="rounded-lg border border-accent/30 bg-accent-soft px-3 py-2 text-[12px] text-accent-ink">
              {sendError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-10 items-center justify-center rounded-full bg-ink px-5 text-[13px] font-medium text-canvas transition-colors hover:bg-ink/85 disabled:opacity-70"
          >
            {busy ? "Mengirim…" : "Kirim pengajuan"}
          </button>
          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-5 text-[13px] font-medium text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={14} aria-hidden />
            Kembali ke daftar
          </Link>
        </div>
      </aside>
    </form>
  );
}
