"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Velaris — animated simplex-noise background.
 *
 * Adapted from the upstream component for this site:
 *
 * - The GL context, shaders and geometry are created once. Colours, speed and
 *   grain are read from a ref on every frame, so a light/dark switch recolours
 *   the field in place instead of tearing the program down and flashing.
 * - Compile and link failures are checked, and WebGL is optional. On failure
 *   the canvas is removed and whatever sits underneath shows through.
 * - The loop stops when the tab is hidden or the canvas is off screen, and
 *   paints at 30 fps: the noise moves too slowly for 60 to look different.
 * - The field always moves. There is deliberately no reduced-motion branch;
 *   the motion is a slow ambient drift and the whole point of the backdrop.
 * - Two knobs beyond upstream: `zoom` sharpens the noise pattern (more visible
 *   structure) and `intensity` pushes each colour mix further towards its stop
 *   (a warmer, less washed-out field). Both are clamped in the shader so a
 *   large value cannot produce a hard posterised edge.
 * - The canvas is created inside the effect rather than in JSX. React's dev
 *   StrictMode mounts effects twice; losing and re-acquiring a context on the
 *   same element returns a dead context, which would leave the backdrop blank
 *   in development. A fresh element per mount sidesteps that.
 */

const vertexShaderGLSL = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentShaderGLSL = `
precision highp float;
varying vec2 vUv;

uniform vec2  u_resolution;
uniform float u_time;
uniform float u_grain;
uniform float u_vignette;
uniform float u_zoom;
uniform float u_intensity;
uniform vec3  u_colors[4];
uniform vec3  u_bg;

vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
           -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
  + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
    dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = vUv;
  float ratio = u_resolution.x / u_resolution.y;
  vec2 p = uv - 0.5;
  p.x *= ratio;
  p *= u_zoom;

  float t = u_time * 0.1;

  float n1 = snoise(p * 0.4 + vec2(t * 0.2, -t * 0.3));
  float n2 = snoise(p * 0.55 + vec2(-t * 0.15, t * 0.25) + n1 * 0.25);
  float n3 = snoise(p * 0.75 + vec2(t * 0.1, -t * 0.2) + n2 * 0.2);

  vec3 col = u_bg;

  float dist = length(p) * 1.5;
  float vignette = 1.0 - smoothstep(0.3, 1.2, dist) * u_vignette;

  col = mix(col, u_colors[0], min(1.0, smoothstep(-0.2, 0.5, n1) * 0.85 * u_intensity));
  col = mix(col, u_colors[1], min(1.0, smoothstep(-0.1, 0.6, n2) * 0.7 * u_intensity));
  col = mix(col, u_colors[2], min(1.0, smoothstep(-0.3, 0.4, n3) * 0.6 * u_intensity));
  col = mix(col, u_colors[3], min(1.0, smoothstep(0.0, 0.7, n1 * n2) * 0.5 * u_intensity));

  float glow = smoothstep(0.8, 0.0, dist) * 0.3;
  col += u_colors[1] * glow;

  col = mix(col * 0.2, col, vignette);

  float grain = fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453 + u_time);
  col += (grain - 0.5) * u_grain * 0.1;

  gl_FragColor = vec4(col, 1.0);
}
`;

export interface VelarisProps {
  bg?: string;
  colors?: string[];
  speed?: number;
  grain?: number;
  /** Edge darkening, 1 being the upstream amount and 0 none. Default 1. */
  vignette?: number;
  /** Noise frequency. 1 is upstream; higher shows more, smaller shapes. */
  zoom?: number;
  /** How far each mix travels towards its colour stop. 1 is upstream. */
  intensity?: number;
  height?: string;
  className?: string;
  children?: React.ReactNode;
}

const DEFAULT_COLORS = ["#86efac", "#4ade80", "#059669", "#000000"];

const hexToRgb = (hex: string): [number, number, number] => {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255,
  ];
};

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const Velaris = ({
  bg = "#000000",
  colors = DEFAULT_COLORS,
  speed = 2.0,
  grain = 0.3,
  vignette = 1,
  zoom = 1,
  intensity = 1,
  height = "100vh",
  className,
  children,
}: VelarisProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const paramsRef = useRef({ bg, colors, speed, grain, vignette, zoom, intensity });
  paramsRef.current = { bg, colors, speed, grain, vignette, zoom, intensity };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
    container.prepend(canvas);

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) {
      canvas.remove();
      return undefined;
    }

    const vertex = compile(gl, gl.VERTEX_SHADER, vertexShaderGLSL);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentShaderGLSL);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) {
      canvas.remove();
      return undefined;
    }
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      canvas.remove();
      return undefined;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const locs = {
      res: gl.getUniformLocation(program, "u_resolution"),
      time: gl.getUniformLocation(program, "u_time"),
      grain: gl.getUniformLocation(program, "u_grain"),
      vignette: gl.getUniformLocation(program, "u_vignette"),
      zoom: gl.getUniformLocation(program, "u_zoom"),
      intensity: gl.getUniformLocation(program, "u_intensity"),
      colors: gl.getUniformLocation(program, "u_colors"),
      bg: gl.getUniformLocation(program, "u_bg"),
    };

    const state = { raf: 0, visible: true, started: 0, lastDraw: 0 };
    const flat = new Float32Array(12);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(container.clientWidth * dpr));
      const heightPx = Math.max(1, Math.round(container.clientHeight * dpr));
      if (canvas.width === width && canvas.height === heightPx) return;
      canvas.width = width;
      canvas.height = heightPx;
      gl.viewport(0, 0, width, heightPx);
      draw(performance.now());
    };

    const draw = (now: number) => {
      const params = paramsRef.current;
      if (!state.started) state.started = now;

      const list = params.colors.length ? params.colors : DEFAULT_COLORS;
      for (let i = 0; i < 4; i++) {
        flat.set(hexToRgb(list[Math.min(i, list.length - 1)]), i * 3);
      }

      gl.uniform2f(locs.res, canvas.width, canvas.height);
      gl.uniform1f(locs.time, ((now - state.started) / 1000) * params.speed);
      gl.uniform1f(locs.grain, params.grain);
      gl.uniform1f(locs.vignette, params.vignette);
      gl.uniform1f(locs.zoom, params.zoom);
      gl.uniform1f(locs.intensity, params.intensity);
      gl.uniform3f(locs.bg, ...hexToRgb(params.bg));
      gl.uniform3fv(locs.colors, flat);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const loop = (now: number) => {
      state.raf = 0;
      if (!state.visible || document.hidden) return;
      if (now - state.lastDraw >= 33) {
        state.lastDraw = now;
        draw(now);
      }
      state.raf = requestAnimationFrame(loop);
    };

    const wake = () => {
      if (state.raf || !state.visible || document.hidden) return;
      state.raf = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver((entries) => {
      state.visible = entries.some((entry) => entry.isIntersecting);
      wake();
    });
    observer.observe(container);

    const sizes = new ResizeObserver(resize);
    sizes.observe(container);

    resize();
    document.addEventListener("visibilitychange", wake);
    wake();

    return () => {
      cancelAnimationFrame(state.raf);
      document.removeEventListener("visibilitychange", wake);
      observer.disconnect();
      sizes.disconnect();
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className={cn("relative w-full overflow-hidden", className)}
    >
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
};

export default Velaris;
