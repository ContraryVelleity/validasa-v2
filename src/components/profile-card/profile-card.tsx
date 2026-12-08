/*
 * ProfileCard, from React Bits, adapted for VALIDASA.
 *
 * Changes from upstream:
 *
 * - The theme palette lives in CSS (`.profile-card` plus a `.dark` block)
 *   instead of a `theme` prop writing inline variables. The rest of the site
 *   decides light/dark with a class on <html> before first paint, so keeping
 *   the palette in CSS means the cards follow the theme with no React state and
 *   no hydration mismatch.
 * - Colours are the site tokens, not the upstream slate ramp.
 * - The holographic foil is masked by a chef-hat tile instead of a logo
 *   pattern, and is much quieter: these are roster portraits, not trading cards.
 * - The contact button is gone. Chefs have no accounts and cannot be contacted,
 *   so a button there would be a dead end. The footer keeps the chef-hat mark,
 *   the age, and the panel status.
 * - The portrait goes through next/image so the 1600 px PNGs are served as
 *   small WebP rather than 2.5 MB each.
 * - Cards fill their grid cell (`width: 100%`) and the type is scaled for a
 *   five-across layout.
 */

"use client";

import { memo, useEffect, useRef } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChefHatIcon } from "@hugeicons/core-free-icons";

import "./profile-card.css";

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='500' height='500'><filter id='g' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>",
)}")`;

/* Upstream tiles the foil with a `</>` logo. Here it is the Hugeicons chef hat,
   drawn from the icon's own path data so the mark stays a library asset and not
   a hand-drawn copy. Masks use the alpha channel, so the strokes are opaque. */
const CHEF_HAT_MASK = (() => {
  const shapes = ChefHatIcon.map(([tag, attrs]) =>
    attrs.d ? `<${tag} d='${String(attrs.d)}' />` : "",
  ).join("");
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' " +
    "stroke='#000' stroke-width='1.7' stroke-linecap='round' " +
    `stroke-linejoin='round'>${shapes}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
})();

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export type ProfileCardProps = {
  name: string;
  title?: string;
  /** Short line under the name, e.g. "42 tahun". */
  handle?: string;
  status?: string;
  statusColor?: string;
  avatarUrl: string;
  avatarAlt?: string;
  /** `object-position` for the portrait inside the tile. */
  avatarPosition?: string;
  radius?: number;
  holo?: number;
  glare?: number;
  enableTilt?: boolean;
  tiltStrength?: number;
  parallax?: number;
  intro?: boolean;
  /** Fired after the pointer has rested on the card for `holdDelay` ms. */
  onHold?: () => void;
  holdDelay?: number;
  className?: string;
};

const ProfileCard = ({
  name,
  title,
  handle = "",
  status = "",
  statusColor,
  avatarUrl,
  avatarAlt,
  avatarPosition,
  radius = 14,
  holo = 0.8,
  glare = 0.5,
  enableTilt = true,
  tiltStrength = 12,
  parallax = 8,
  intro = true,
  onHold,
  holdDelay = 1000,
  className = "",
}: ProfileCardProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<{ aim: (x: number, y: number, on?: boolean) => void } | null>(null);

  const settings = { enableTilt, tiltStrength, parallax, intro, onHold, holdDelay };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = { width: root.offsetWidth, height: root.offsetHeight };
    const x = { p: 0, v: 0, target: 0 };
    const y = { p: 0, v: 0, target: 0 };
    const light = { p: 0, target: 0 };
    let raf = 0;
    let last = 0;
    let slowUntil = 0;
    let touchId: number | null = null;
    let holdTimer = 0;
    let holdOrigin: { x: number; y: number } | null = null;

    /* Press-and-hold opens the chef's background sheet. Cancelled by release, by
       leaving the card, and by any drag past a few pixels (that is a scroll). */
    const clearHold = () => {
      window.clearTimeout(holdTimer);
      holdTimer = 0;
      holdOrigin = null;
      root.removeAttribute("data-holding");
    };

    const startHold = (event: PointerEvent) => {
      const { onHold: handleHold, holdDelay: delay } = settingsRef.current;
      if (!handleHold || event.button > 0) return;
      clearHold();
      holdOrigin = { x: event.clientX, y: event.clientY };
      root.style.setProperty("--pc-hold-duration", `${delay}ms`);
      root.setAttribute("data-holding", "true");
      holdTimer = window.setTimeout(() => {
        holdTimer = 0;
        root.removeAttribute("data-holding");
        settingsRef.current.onHold?.();
      }, delay);
    };

    const write = () => {
      const { enableTilt: tiltOn, tiltStrength: strength, parallax: depth } = settingsRef.current;
      const angle = tiltOn && !reduced ? strength : 0;
      const tilt = Math.min(1, Math.hypot(x.p, y.p));
      const style = root.style;
      style.setProperty("--pc-light-x", `${((x.p + 1) * 0.5 * size.width).toFixed(1)}px`);
      style.setProperty("--pc-light-y", `${((y.p + 1) * 0.5 * size.height).toFixed(1)}px`);
      style.setProperty("--pc-pointer-x", `${((x.p + 1) * 50).toFixed(2)}%`);
      style.setProperty("--pc-pointer-y", `${((y.p + 1) * 50).toFixed(2)}%`);
      style.setProperty("--pc-band-x", `${(50 + x.p * 15).toFixed(2)}%`);
      style.setProperty("--pc-band-y", `${(50 + y.p * 15).toFixed(2)}%`);
      style.setProperty("--pc-rotate-x", `${(y.p * angle).toFixed(3)}deg`);
      style.setProperty("--pc-rotate-y", `${(-x.p * angle).toFixed(3)}deg`);
      style.setProperty("--pc-shift-x", `${(x.p * (reduced ? 0 : depth)).toFixed(2)}px`);
      style.setProperty("--pc-shift-y", `${(y.p * (reduced ? 0 : depth)).toFixed(2)}px`);
      style.setProperty("--pc-reach", tilt.toFixed(4));
      style.setProperty("--pc-tilt", (tilt * light.p).toFixed(4));
      style.setProperty("--pc-active", light.p.toFixed(4));
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const slow = now < slowUntil;
      const stiffness = slow ? 24 : 120;
      const damping = slow ? 9 : 16;
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        for (const axis of [x, y]) {
          axis.v += (stiffness * (axis.target - axis.p) - damping * axis.v) * h;
          axis.p += axis.v * h;
        }
      }
      const tau = light.target > light.p ? 0.18 : slow ? 0.9 : 0.45;
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau));
      write();
      const moving =
        Math.abs(x.target - x.p) > 0.0005 ||
        Math.abs(y.target - y.p) > 0.0005 ||
        Math.abs(x.v) > 0.0005 ||
        Math.abs(y.v) > 0.0005 ||
        Math.abs(light.target - light.p) > 0.002;
      if (moving) {
        raf = requestAnimationFrame(frame);
      } else {
        x.p = x.target;
        y.p = y.target;
        light.p = light.target;
        write();
        raf = 0;
      }
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const aim = (nx: number, ny: number, on = true) => {
      x.target = clamp(nx, -1, 1);
      y.target = clamp(ny, -1, 1);
      light.target = on ? 1 : 0;
      slowUntil = 0;
      wake();
    };

    const aimAt = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      aim(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        ((event.clientY - rect.top) / rect.height) * 2 - 1,
      );
    };

    const release = () => aim(0, 0, false);

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") aimAt(event);
    };
    const onMove = (event: PointerEvent) => {
      if (holdOrigin) {
        const drift = Math.hypot(event.clientX - holdOrigin.x, event.clientY - holdOrigin.y);
        if (drift > 10) clearHold();
      }
      if (event.pointerType === "mouse" || event.pointerId === touchId) aimAt(event);
    };
    const onLeave = (event: PointerEvent) => {
      clearHold();
      if (event.pointerType === "mouse") release();
    };
    const onDown = (event: PointerEvent) => {
      if (event.button > 0) return;
      startHold(event);
      if (event.pointerType === "mouse") return;
      touchId = event.pointerId;
      aimAt(event);
    };
    const onUp = (event: PointerEvent) => {
      clearHold();
      if (event.pointerId !== touchId) return;
      touchId = null;
      release();
    };
    const onCancel = () => {
      clearHold();
      touchId = null;
      release();
    };
    const onContextMenu = (event: Event) => {
      if (!settingsRef.current.onHold) return;
      event.preventDefault();
      clearHold();
    };

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onCancel);
    root.addEventListener("contextmenu", onContextMenu);

    const observer = new ResizeObserver(() => {
      size.width = root.offsetWidth;
      size.height = root.offsetHeight;
      write();
    });
    observer.observe(root);

    engineRef.current = { aim };

    if (settingsRef.current.intro && !reduced) {
      x.p = 0.62;
      y.p = -0.55;
      light.p = 1;
      slowUntil = performance.now() + 1400;
      write();
      wake();
    } else {
      write();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(holdTimer);
      observer.disconnect();
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onCancel);
      root.removeEventListener("contextmenu", onContextMenu);
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.aim(0, 0, false);
  }, [enableTilt, tiltStrength, parallax]);

  return (
    <div
      ref={rootRef}
      className={`profile-card ${className}`.trim()}
      {...(onHold
        ? {
            role: "button",
            tabIndex: 0,
            "aria-haspopup": "dialog" as const,
            "aria-label": `Baca latar belakang ${name}`,
          }
        : {})}
      onKeyDown={(event) => {
        if (!onHold) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onHold();
        }
      }}
      style={
        {
          "--pc-radius": `${Math.max(0, radius)}px`,
          "--pc-holo": clamp(holo, 0, 1),
          "--pc-glare": clamp(glare, 0, 1),
          "--pc-parallax": `${Math.max(0, parallax)}px`,
          ...(statusColor ? { "--pc-status": statusColor } : {}),
          "--pc-grain": GRAIN,
          "--pc-pattern": CHEF_HAT_MASK,
          "--pc-pattern-size": "76px 76px",
          "--pc-holo-gain": 0.9,
        } as React.CSSProperties
      }
    >
      <div className="profile-card__body">
        <div className="profile-card__tile">
          <span className="profile-card__sheen" />
          <span className="profile-card__holo">
            <span className="profile-card__holo-glow" />
            <span className="profile-card__holo-shift" />
          </span>

          <Image
            className="profile-card__photo"
            src={avatarUrl}
            alt={avatarAlt ?? name}
            width={1600}
            height={1600}
            sizes="(min-width: 1024px) 19vw, (min-width: 768px) 30vw, 46vw"
            draggable={false}
            style={avatarPosition ? { objectPosition: avatarPosition } : undefined}
          />

          {(name || title) && (
            <>
              <span className="profile-card__scrim" />
              <div className="profile-card__info">
                {name && <h3 className="profile-card__name">{name}</h3>}
                {title && <p className="profile-card__title">{title}</p>}
              </div>
            </>
          )}
          <span className="profile-card__tile-rim" />
        </div>

        {(handle || status) && (
          <div className="profile-card__footer">
            <span className="profile-card__mark" aria-hidden>
              <HugeiconsIcon icon={ChefHatIcon} size={14} strokeWidth={1.7} />
            </span>
            <div className="profile-card__meta">
              {handle && <span className="profile-card__handle">{handle}</span>}
              {status && <span className="profile-card__status">{status}</span>}
            </div>
          </div>
        )}

        <span className="profile-card__glare" />
        <span className="profile-card__shade" />
        <span className="profile-card__rim" />
        {onHold ? <span className="profile-card__hold" aria-hidden /> : null}
      </div>
    </div>
  );
};

export default memo(ProfileCard);
