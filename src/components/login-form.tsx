"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  LockPasswordIcon,
  Mail01Icon,
  ViewIcon,
  ViewOffIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { matchDemoAccount } from "@/lib/demo-auth";
import { contact } from "@/lib/site";
import { BackLink, Field, FormAlert, SubmitButton } from "@/components/form";

type Role = "owner" | "admin";

type Errors = { email?: string; password?: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("owner");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  const validate = (): Errors => {
    const found: Errors = {};

    if (!email.trim()) {
      found.email = "Email wajib diisi.";
    } else if (!emailPattern.test(email.trim())) {
      found.email = "Format email belum benar, contoh: nama@usaha.id";
    }

    if (!password) {
      found.password = "Kata sandi wajib diisi.";
    }

    return found;
  };

  const onLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);

    const found = validate();
    setErrors(found);

    if (Object.keys(found).length > 0) {
      document.querySelector<HTMLInputElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    const role = matchDemoAccount(email, password);

    if (!role) {
      setErrors({ password: "Email dan kata sandi tidak cocok. Periksa lagi." });
      document.querySelector<HTMLInputElement>('[name="password"]')?.focus();
      return;
    }

    setBusy(true);
    router.push(role === "admin" ? "/admin" : "/dashboard");
  };

  const onForgot = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !emailPattern.test(email.trim())) {
      setErrors({ email: "Isi email akunmu dulu supaya tautan bisa dikirim." });
      return;
    }
    setErrors({});
    setForgotSent(true);
  };

  if (forgot) {
    return (
      <AuthShell>
        <BackLink href="/masuk">Kembali ke halaman masuk</BackLink>

        <h1 className="mt-6 text-[1.65rem] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
          Lupa kata sandi
        </h1>
        <p className="mt-2 max-w-[40ch] text-[13.5px] leading-relaxed text-ink-soft">
          Masukkan email akunmu. Kami kirim tautan untuk membuat kata sandi baru.
        </p>

        {forgotSent ? (
          <div className="mt-7 rounded-xl border border-line bg-surface p-5">
            <p className="text-[14px] font-semibold text-ink">Tautan sudah diminta.</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
              Kalau email <span className="font-medium text-ink">{email}</span> terdaftar,
              tautan reset akan masuk ke kotak masuk dalam beberapa menit. Cek juga
              folder spam.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/masuk"
                className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-ink"
              >
                Kembali ke masuk
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <button
                type="button"
                onClick={() => setForgotSent(false)}
                className="text-[13px] text-ink-soft underline decoration-line underline-offset-4 hover:text-ink"
              >
                Kirim ulang
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onForgot} noValidate className="mt-7 space-y-4">
            <Field
              label="Email"
              name="email"
              type="email"
              inputMode="email"
              required
              autoComplete="email"
              placeholder="nama@usaha.id"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (attempted || errors.email) setErrors({});
              }}
              error={errors.email}
              icon={Mail01Icon}
            />
            <SubmitButton>Kirim tautan reset</SubmitButton>
          </form>
        )}
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <BackLink href="/">Kembali ke beranda</BackLink>

      <h1 className="mt-6 text-[1.65rem] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
        Masuk ke VALIDASA
      </h1>
      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
        Pantau progres pengajuan dan baca laporan yang sudah terbit.
      </p>

      <div
        role="tablist"
        aria-label="Jenis akun"
        className="mt-6 grid grid-cols-2 gap-1 rounded-full border border-line bg-surface p-1"
      >
        {(
          [
            { id: "owner", label: "UMKM" },
            { id: "admin", label: "Admin validasi" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={role === item.id}
            onClick={() => {
              setRole(item.id);
              setErrors({});
            }}
            className={`h-8 rounded-full text-[12.5px] font-medium transition-colors ${
              role === item.id
                ? "bg-ink text-canvas"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <form onSubmit={onLogin} noValidate className="mt-6 space-y-4">
        <Field
          label="Email"
          name="email"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          placeholder={role === "admin" ? "nama@validasa.id" : "nama@usaha.id"}
          value={email}
          onChange={(event) => {
            const next = event.target.value;
            setEmail(next);
            if (attempted) {
              setErrors((prev) => ({
                ...prev,
                email: !next.trim()
                  ? "Email wajib diisi."
                  : !emailPattern.test(next.trim())
                    ? "Format email belum benar, contoh: nama@usaha.id"
                    : undefined,
              }));
            }
          }}
          error={errors.email}
          icon={Mail01Icon}
        />

        <Field
          label="Kata sandi"
          name="password"
          type={showPassword ? "text" : "password"}
          required
          autoComplete="current-password"
          value={password}
          onChange={(event) => {
            const next = event.target.value;
            setPassword(next);
            if (attempted) {
              setErrors((prev) => ({
                ...prev,
                password: next ? undefined : "Kata sandi wajib diisi.",
              }));
            }
          }}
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

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-[12.5px] text-ink-soft">
            <input
              type="checkbox"
              name="remember"
              className="h-3.5 w-3.5 rounded border-line accent-ink"
            />
            Ingat saya
          </label>
          <button
            type="button"
            onClick={() => {
              setForgot(true);
              setForgotSent(false);
            }}
            className="text-[12.5px] font-medium text-ink-soft underline decoration-line underline-offset-4 hover:text-ink"
          >
            Lupa kata sandi?
          </button>
        </div>

        {role === "admin" ? (
          <FormAlert>
            Akun admin dibuat oleh tim VALIDASA, tidak bisa didaftarkan sendiri.
          </FormAlert>
        ) : null}

        <SubmitButton disabled={busy}>
          {busy ? "Memeriksa…" : "Masuk"}
        </SubmitButton>
      </form>

      {role === "owner" ? (
        <p className="mt-6 border-t border-line-soft pt-5 text-[13px] text-ink-soft">
          Belum punya akun?{" "}
          <Link
            href="/daftar"
            className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Daftar UMKM
          </Link>
        </p>
      ) : (
        <p className="mt-6 border-t border-line-soft pt-5 text-[13px] text-ink-soft">
          Butuh akses admin?{" "}
          <a
            href={`mailto:${contact.email}`}
            className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Hubungi tim VALIDASA
          </a>
          .
        </p>
      )}
    </AuthShell>
  );
}
