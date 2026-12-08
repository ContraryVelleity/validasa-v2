"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * AnimatedContent — React Bits.
 *
 * Moves its children into place once they scroll into view. Two deliberate
 * departures from the upstream demo:
 *
 * 1. The wrapper is NOT `visibility: hidden` on the server. Content that only
 *    appears after hydration is content a crawler and a no-JS reader never see.
 *    It is marked hidden by the pre-paint script instead, exactly like the
 *    existing reveal system, so the markup always ships readable.
 * 2. If GSAP never runs, a safety net clears the hidden state. Animation is
 *    decoration; it must not be able to hide the page.
 */

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Direction = "vertical" | "horizontal";
type StaggerFrom = "start" | "end" | "center" | "edges" | "random";
type Wipe = "none" | "up" | "down" | "left" | "right" | "center";

type AnimatedContentProps = {
  children: ReactNode;
  container?: string | HTMLElement;
  distance?: number;
  direction?: Direction;
  reverse?: boolean;
  duration?: number;
  ease?: string;
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  blur?: number;
  rotate?: number;
  tilt?: number;
  wipe?: Wipe;
  threshold?: number;
  delay?: number;
  stagger?: number;
  staggerFrom?: StaggerFrom;
  trigger?: "scroll" | "mount";
  once?: boolean;
  scrub?: boolean | number;
  disappearAfter?: number;
  disappearDuration?: number;
  disappearEase?: string;
  onStart?: () => void;
  onComplete?: () => void;
  onDisappearanceComplete?: () => void;
  className?: string;
  style?: CSSProperties;
};

const WIPES: Record<Exclude<Wipe, "none">, string> = {
  up: "linear-gradient(to top, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))",
  down: "linear-gradient(to bottom, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))",
  left: "linear-gradient(to left, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))",
  right:
    "linear-gradient(to right, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))",
  center:
    "radial-gradient(farthest-corner at 50% 50%, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))",
};

export default function AnimatedContent({
  children,
  container,
  distance = 100,
  direction = "vertical",
  reverse = false,
  duration = 0.8,
  ease = "power3.out",
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  blur = 0,
  rotate = 0,
  tilt = 0,
  wipe = "none",
  threshold = 0.1,
  delay = 0,
  stagger = 0,
  staggerFrom = "start",
  trigger = "scroll",
  once = true,
  scrub = false,
  disappearAfter = 0,
  disappearDuration = 0.5,
  disappearEase = "power3.in",
  onStart,
  onComplete,
  onDisappearanceComplete,
  className = "",
  style,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const callbacksRef = useRef({ onStart, onComplete, onDisappearanceComplete });
  callbacksRef.current = { onStart, onComplete, onDisappearanceComplete };

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    // Optional custom scroller: a selector or an element. Omitted means the
    // window, which is the case on every page of this site.
    let scroller: Element | null = null;
    if (typeof container === "string") scroller = document.querySelector(container);
    else if (container) scroller = container;
    const scrollerVars = scroller ? { scroller } : {};

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    // Set the moment an entrance tween starts. The safety net below only
    // rescues blocks whose ScrollTrigger never fired; without this it could
    // snap a block mid-entrance and cancel the animation it is meant to protect.
    let started = false;

    // Never leave the block hidden if something below throws.
    const ctx = gsap.context(() => {
      const targets = stagger > 0 && el.children.length ? Array.from(el.children) : [el];
      const horizontal = direction === "horizontal";
      const axis = horizontal ? "x" : "y";
      const sign = reverse ? -1 : 1;
      const mask = wipe !== "none" ? WIPES[wipe] : null;

      gsap.set(el, { visibility: "visible" });

      if (reduce) {
        callbacksRef.current.onComplete?.();
        return;
      }

      const from: gsap.TweenVars = {
        [axis]: distance * sign,
        scale,
        opacity: animateOpacity ? initialOpacity : 1,
      };
      const to: gsap.TweenVars = { [axis]: 0, scale: 1, opacity: 1, duration, ease };

      if (blur > 0) {
        from.filter = `blur(${blur}px)`;
        to.filter = "blur(0px)";
      }
      if (rotate) {
        from.rotation = rotate * sign;
        to.rotation = 0;
      }
      if (tilt) {
        const tiltAxis = horizontal ? "rotationY" : "rotationX";
        from[tiltAxis] = horizontal ? -tilt * sign : tilt * sign;
        to[tiltAxis] = 0;
        from.transformPerspective = 900;
        to.transformPerspective = 900;
      }
      if (mask) {
        gsap.set(targets, { maskImage: mask, webkitMaskImage: mask });
        from["--ac-wipe"] = 0;
        to["--ac-wipe"] = 1;
      }
      if (stagger > 0) to.stagger = { each: stagger, from: staggerFrom };

      // Once the tween lands, hand the element back to CSS. Leaving the inline
      // transform in place would trap any later `:hover` transform on a child.
      const settle = () => {
        if (scrub) return;
        gsap.set(
          targets,
          { clearProps: mask ? "filter,transform,maskImage,webkitMaskImage" : "filter,transform" },
        );
      };

      const disappear = () => {
        if (disappearAfter <= 0) return;
        const out: gsap.TweenVars = {
          [axis]: -distance * sign,
          scale: 0.8,
          opacity: animateOpacity ? initialOpacity : 0,
          delay: disappearAfter,
          duration: disappearDuration,
          ease: disappearEase,
          onComplete: () => callbacksRef.current.onDisappearanceComplete?.(),
        };
        if (blur > 0) out.filter = `blur(${blur}px)`;
        if (stagger > 0) out.stagger = { each: stagger, from: staggerFrom };
        gsap.to(targets, out);
      };

      const tl = gsap.timeline({
        paused: true,
        onStart: () => {
          started = true;
          callbacksRef.current.onStart?.();
        },
        onComplete: () => {
          callbacksRef.current.onComplete?.();
          settle();
          if (once && !scrub) disappear();
        },
      });
      tl.fromTo(targets, from, to, scrub ? 0 : Math.max(delay, 0));

      if (trigger === "mount") {
        tl.play();
        return;
      }

      const start = `top ${(1 - threshold) * 100}%`;

      if (scrub) {
        ScrollTrigger.create({
          trigger: el,
          ...scrollerVars,
          start,
          end: `top ${Math.max((1 - threshold) * 100 - 45, 5)}%`,
          scrub: scrub === true ? true : Math.max(Number(scrub) || 0, 0.01),
          animation: tl,
        });
        return;
      }

      ScrollTrigger.create({
        trigger: el,
        ...scrollerVars,
        start,
        once,
        onEnter: () => tl.play(),
        onLeaveBack: once
          ? undefined
          : () => {
              if (mask) gsap.set(targets, { maskImage: mask, webkitMaskImage: mask });
              tl.reverse();
            },
      });
    }, el);

    // Belt and braces, in two parts.
    //
    // a) The pre-paint script hides these blocks with CSS. If GSAP never runs
    //    (a throwing import, a blocked chunk), that hidden state would be
    //    permanent, so clear it.
    // b) GSAP writes inline `opacity: 0` before the block scrolls in. If the
    //    ScrollTrigger never fires while the block is on screen, the block is
    //    invisible for no reason. Only fix that when it is actually in view,
    //    so off-screen blocks still get their animation.
    const safety = window.setTimeout(() => {
      const style = getComputedStyle(el);
      if (style.visibility === "hidden") {
        gsap.set(el, { visibility: "visible", clearProps: "visibility" });
        return;
      }
      // A running tween owns these properties; leave it alone.
      if (started) return;
      const rect = el.getBoundingClientRect();
      const onScreen = rect.top < window.innerHeight && rect.bottom > 0;
      // `filter` matters as much as opacity: a blur entrance starts at
      // `blur(4px)`, and clearing only opacity/transform leaves the block
      // visible but permanently out of focus.
      const stuck = Number(style.opacity) === 0 || style.filter.includes("blur");
      if (onScreen && stuck) {
        gsap.set(el, { opacity: 1, clearProps: "opacity,transform,filter" });
      }
    }, 2500);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
  }, [
    container,
    distance,
    direction,
    reverse,
    duration,
    ease,
    initialOpacity,
    animateOpacity,
    scale,
    blur,
    rotate,
    tilt,
    wipe,
    threshold,
    delay,
    stagger,
    staggerFrom,
    trigger,
    once,
    scrub,
    disappearAfter,
    disappearDuration,
    disappearEase,
  ]);

  return (
    <div ref={ref} className={className} style={style} data-animated-content="">
      {children}
    </div>
  );
}
