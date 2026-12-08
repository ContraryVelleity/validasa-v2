"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  LockPasswordIcon,
  Mail01Icon,
  Store01Icon,
  UserIcon,
  ViewIcon,
  ViewOffIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { BackLink, Field, FormAlert, SubmitButton } from "@/components/form";

type Values = {
  owner: string;
  business: string;
  email: string;
  whatsapp: string;
  password: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const initial: Values = {
  owner: "",
  business: "",
  email: "",
  whatsapp: "",
  password: "",
};

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (!values.owner.trim()) errors.owner = "Nama pemilik wajib diisi.";

  if (!values.business.trim()) {
    errors.business = "Nama usaha wajib diisi.";
  }

  if (!values.email.trim()) {
    errors.email = "Email wajib diisi.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Format email belum benar, contoh: nama@usaha.id";
  }

  const digits = values.whatsapp.replace(/\D/g, "");
  if (!digits) {
    errors.whatsapp = "Nomor WhatsApp wajib diisi.";
  } else if (digits.length < 9 || digits.length > 15) {
    errors.whatsapp = "Nomor terlihat terlalu pendek atau terlalu panjang.";
  }

  if (!values.password) {
    errors.password = "Kata sandi wajib diisi.";
  } else if (values.password.length < 8) {
    errors.password = "Minimal 8 karakter.";
  }

  return errors;
}

export function RegisterForm() {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const update = (key: keyof Values) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = { ...values, [key]: event.target.value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      const first = document.querySelector<HTMLInputElement>(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }

    // No backend yet: this is the visible end state of the flow.
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setDone(true);
    }, 500);
  };

  return (
    <AuthShell>
      <BackLink href="/">Kembali ke beranda</BackLink>

      <h1 className="mt-6 text-[1.65rem] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
        Buat akun UMKM
      </h1>
      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
        Pengajuan pertama gratis. Tidak perlu kartu kredit.
      </p>

      {done ? (
        <div className="mt-7 rounded-xl border border-line bg-surface p-5">
          <p className="text-[14px] font-semibold text-ink">Data sudah lengkap.</p>
          <Link
            href="/"
            className="group mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink"
          >
            Kembali ke beranda
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-7 space-y-4">
          <Field
            label="Nama pemilik"
            name="owner"
            required
            autoComplete="name"
            placeholder="Nama sesuai KTP"
            value={values.owner}
            onChange={update("owner")}
            error={errors.owner}
            icon={UserIcon}
          />
          <Field
            label="Nama usaha"
            name="business"
            required
            autoComplete="organization"
            placeholder="Contoh: Sambal Bu Yanti"
            value={values.business}
            onChange={update("business")}
            error={errors.business}
            icon={Store01Icon}
          />
          <Field
            label="Email"
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            placeholder="nama@usaha.id"
            value={values.email}
            onChange={update("email")}
            error={errors.email}
            icon={Mail01Icon}
          />
          <Field
            label="Nomor WhatsApp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            hint="Diawali 62"
            placeholder="0812xxxxxxxx"
            value={values.whatsapp}
            onChange={update("whatsapp")}
            error={errors.whatsapp}
            icon={WhatsappIcon}
          />

          <Field
            label="Kata sandi"
            name="password"
            type={showPassword ? "text" : "password"}
            hint="Minimal 8 karakter"
            required
            autoComplete="new-password"
            value={values.password}
            onChange={update("password")}
            error={errors.password}
            icon={LockPasswordIcon}
            trailing={
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                aria-pressed={showPassword}
                className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-md text-ink-faint transition-colors hover:text-ink"
              >
                <HugeiconsIcon icon={showPassword ? ViewOffIcon : ViewIcon} size={15} aria-hidden />
              </button>
            }
          />

          <FormAlert>
            Pastikan nomor WhatsApp aktif. Tim VALIDASA memakainya untuk
            mengonfirmasi jadwal pengambilan sampel.
          </FormAlert>

          <SubmitButton disabled={busy}>
            {busy ? "Memeriksa…" : "Buat akun"}
          </SubmitButton>

          <p className="text-center text-[12px] leading-relaxed text-ink-faint">
            Dengan mendaftar kamu setuju pada{" "}
            <Link href="/ketentuan" className="text-ink-soft underline decoration-line underline-offset-2 hover:text-ink">
              ketentuan layanan
            </Link>{" "}
            dan{" "}
            <Link href="/privasi" className="text-ink-soft underline decoration-line underline-offset-2 hover:text-ink">
              kebijakan privasi
            </Link>
            .
          </p>
        </form>
      )}

      <p className="mt-6 border-t border-line-soft pt-5 text-[13px] text-ink-soft">
        Sudah punya akun?{" "}
        <Link href="/masuk" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
          Masuk
        </Link>
      </p>
    </AuthShell>
  );
}
