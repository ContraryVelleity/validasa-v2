import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import { AlertCircleIcon, ArrowLeft01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import Link from "next/link";

export function Field({
  label,
  name,
  type = "text",
  hint,
  error,
  required,
  autoComplete,
  inputMode,
  placeholder,
  defaultValue,
  value,
  onChange,
  icon,
  trailing,
}: {
  label: string;
  name: string;
  type?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "numeric";
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: IconSvgElement;
  trailing?: React.ReactNode;
}) {
  const id = `field-${name}`;
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[13px] font-medium text-ink">
          {label}
          {required ? null : (
            <span className="ml-1.5 text-[11.5px] font-normal text-ink-faint">opsional</span>
          )}
        </label>
        {hint ? (
          <span id={`${id}-hint`} className="text-[11.5px] text-ink-faint">
            {hint}
          </span>
        ) : null}
      </div>

      <div className="relative mt-1.5">
        {icon ? (
          <HugeiconsIcon
            icon={icon}
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
            aria-hidden
          />
        ) : null}
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          inputMode={inputMode}
          placeholder={placeholder}
          defaultValue={defaultValue}
          value={value}
          onChange={onChange}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={`h-10 w-full rounded-lg border bg-surface text-[14px] text-ink placeholder:text-ink-faint/70 transition-colors focus:border-ink ${
            icon ? "pl-9" : "pl-3"
          } ${trailing ? "pr-10" : "pr-3"} ${error ? "border-accent" : "border-line"}`}
        />
        {trailing}
      </div>

      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-[12px] text-accent-ink">
          <HugeiconsIcon icon={AlertCircleIcon} size={13} className="mt-0.5 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function FormAlert({
  tone = "info",
  children,
}: {
  tone?: "info" | "error";
  children: React.ReactNode;
}) {
  const isError = tone === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-[12.5px] leading-relaxed ${
        isError
          ? "border-accent/30 bg-accent-soft text-accent-ink"
          : "border-line bg-canvas text-ink-soft"
      }`}
    >
      <HugeiconsIcon
        icon={isError ? AlertCircleIcon : InformationCircleIcon}
        size={14}
        className="mt-0.5 shrink-0"
        aria-hidden
      />
      <div>{children}</div>
    </div>
  );
}

export function SubmitButton({
  children,
  disabled,
}: {
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="h-10 w-full rounded-full bg-ink text-[13.5px] font-medium text-canvas transition-colors hover:bg-ink/85 disabled:cursor-not-allowed disabled:opacity-45"
    >
      {children}
    </button>
  );
}

export function FieldLabel({
  htmlFor,
  label,
  hint,
  required = true,
}: {
  htmlFor: string;
  label: string;
  hint?: string;
  required?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <label htmlFor={htmlFor} className="text-[13px] font-medium text-ink">
        {label}
        {required ? null : (
          <span className="ml-1.5 text-[11.5px] font-normal text-ink-faint">opsional</span>
        )}
      </label>
      {hint ? (
        <span id={`${htmlFor}-hint`} className="text-[11.5px] text-ink-faint">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

export function TextArea({
  label,
  name,
  hint,
  error,
  required,
  placeholder,
  rows = 4,
  maxLength,
  value,
  onChange,
}: {
  label: string;
  name: string;
  hint?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  const id = `field-${name}`;
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div>
      <FieldLabel htmlFor={id} label={label} hint={hint} required={required} />
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        maxLength={maxLength}
        value={value}
        onChange={onChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={`mt-1.5 w-full resize-y rounded-lg border bg-surface px-3 py-2.5 text-[14px] leading-relaxed text-ink placeholder:text-ink-faint/70 transition-colors focus:border-ink ${
          error ? "border-accent" : "border-line"
        }`}
      />
      <div className="mt-1.5 flex items-start justify-between gap-3">
        {error ? (
          <p id={`${id}-error`} className="flex items-start gap-1.5 text-[12px] text-accent-ink">
            <HugeiconsIcon icon={AlertCircleIcon} size={13} className="mt-0.5 shrink-0" aria-hidden />
            {error}
          </p>
        ) : (
          <span />
        )}
        {maxLength ? (
          <span className="shrink-0 text-[11px] tabular-nums text-ink-faint">
            {value.length}/{maxLength}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-soft transition-colors hover:text-ink"
    >
      <HugeiconsIcon
        icon={ArrowLeft01Icon}
        size={14}
        className="transition-transform duration-200 group-hover:-translate-x-0.5"
        aria-hidden
      />
      {children}
    </Link>
  );
}
