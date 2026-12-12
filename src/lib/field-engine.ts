import { hueAt, type ResolvedField } from "@/lib/field-presets";

const MAX = 4200;
const BUCKETS = 36;
const HISTORY = 22;

export type FieldEngineApi = {
  reset: () => void;
  capture: () => Promise<Blob | null>;
  stop: () => void;
};

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

export function createFieldEngine(
  canvas: HTMLCanvasElement,
  getField: () => ResolvedField,
): FieldEngineApi {
  const gl = canvas.getContext("2d", { alpha: false, desynchronized: true });
  if (!gl) {
    return {
      reset: () => undefined,
      capture: async () => null,
      stop: () => undefined,
    };
  }
  const ctx: CanvasRenderingContext2D = gl;

  const x = new Float32Array(MAX);
  const y = new Float32Array(MAX);
  const px = new Float32Array(MAX);
  const py = new Float32Array(MAX);
  const vx = new Float32Array(MAX);
  const vy = new Float32Array(MAX);
  const seed = new Float32Array(MAX);
  const skip = new Uint8Array(MAX);
  const colorOf = new Uint8Array(MAX);
  const colors = new Array<string>(BUCKETS);

  const hx = new Float32Array(HISTORY);
  const hy = new Float32Array(HISTORY);

  const pointer = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    t: 0,
    inside: false,
    held: false,
    seen: false,
    hist: 0,
  };

  type Ring = { x: number; y: number; age: number; hue: number; active: boolean };
  const rings: Ring[] = Array.from({ length: 6 }, () => ({
    x: 0,
    y: 0,
    age: 0,
    hue: 200,
    active: false,
  }));

  let cssW = 1;
  let cssH = 1;
  let alive = 0;
  let time = 0;
  let last = 0;
  let raf = 0;
  let stopped = false;
  let colorKey = "";
  let bgPainted = "";
  let glowHue = 200;
  let reduced = false;
  let needsResize = true;

  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  reduced = mq.matches;
  const onMotion = () => {
    reduced = mq.matches;
  };
  mq.addEventListener("change", onMotion);

  function spawn(i: number) {
    x[i] = Math.random() * cssW;
    y[i] = Math.random() * cssH;
    px[i] = x[i];
    py[i] = y[i];
    vx[i] = (Math.random() - 0.5) * 30;
    vy[i] = (Math.random() - 0.5) * 30;
    seed[i] = Math.random();
    skip[i] = 1;
  }

  function ensureCount(n: number) {
    const target = clamp(n | 0, 0, MAX);
    if (target > alive) {
      for (let i = alive; i < target; i++) spawn(i);
    }
    alive = target;
  }

  function paintSolid(color: string) {
    ctx.setTransform(canvas.width / cssW, 0, 0, canvas.height / cssH, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, cssW, cssH);
    bgPainted = color;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const nextW = Math.max(1, rect.width);
    const nextH = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const bw = Math.max(1, Math.round(nextW * dpr));
    const bh = Math.max(1, Math.round(nextH * dpr));
    const sizeChanged = canvas.width !== bw || canvas.height !== bh;
    cssW = nextW;
    cssH = nextH;
    if (!sizeChanged) return;
    canvas.width = bw;
    canvas.height = bh;
    const field = getField();
    paintSolid(field.background);
    if (alive === 0) ensureCount(field.count);
  }

  function hueOffset(field: ResolvedField) {
    return ((time * field.shift * 16) % 360 + 360) % 360;
  }

  function rebuildColors(field: ResolvedField) {
    const off = Math.round(hueOffset(field));
    const key = `${field.palette}:${field.light ? 1 : 0}:${field.hue0}:${field.hue1}:${field.sat}:${off}`;
    if (key === colorKey) return;
    colorKey = key;
    for (let i = 0; i < BUCKETS; i++) {
      const u = i / (BUCKETS - 1);
      const h = (hueAt(field.hue0, field.hue1, field.hueWrap, u) + off) % 360;
      const l = field.light ? field.litDark : field.lit;
      const s = field.light ? Math.min(field.sat, field.sat > 80 ? 72 : 48) : field.sat;
      colors[i] = `hsl(${h.toFixed(1)} ${s}% ${l}%)`;
    }
    glowHue = (hueAt(field.hue0, field.hue1, field.hueWrap, 0.45) + off) % 360;
  }

  function impulse(atX: number, atY: number) {
    const reach = 280;
    for (let i = 0; i < alive; i++) {
      const dx = x[i] - atX;
      const dy = y[i] - atY;
      const dist = Math.hypot(dx, dy);
      if (dist < 8 || dist > reach) continue;
      const k = (1 - dist / reach) * (reduced ? 280 : 640);
      vx[i] += (dx / dist) * k;
      vy[i] += (dy / dist) * k;
    }
    const field = getField();
    for (const ring of rings) {
      if (ring.active) continue;
      ring.active = true;
      ring.x = atX;
      ring.y = atY;
      ring.age = 0;
      ring.hue = hueAt(field.hue0, field.hue1, field.hueWrap, Math.random());
      break;
    }
  }

  function reset() {
    alive = 0;
    pointer.hist = 0;
    pointer.vx = 0;
    pointer.vy = 0;
    for (const ring of rings) ring.active = false;
    const field = getField();
    resize();
    paintSolid(field.background);
    ensureCount(field.count);
  }

  function pushHistory(px0: number, py0: number) {
    const i = pointer.hist % HISTORY;
    hx[i] = px0;
    hy[i] = py0;
    pointer.hist += 1;
  }

  function setFromEvent(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    const now = performance.now();
    if (!pointer.seen) {
      pointer.vx = 0;
      pointer.vy = 0;
      pointer.seen = true;
    } else {
      const dt = Math.max(0.008, (now - pointer.t) / 1000);
      let pvx = (nx - pointer.x) / dt;
      let pvy = (ny - pointer.y) / dt;
      const sp = Math.hypot(pvx, pvy);
      const cap = 3200;
      if (sp > cap) {
        pvx *= cap / sp;
        pvy *= cap / sp;
      }
      pointer.vx = pvx;
      pointer.vy = pvy;
    }
    pointer.x = nx;
    pointer.y = ny;
    pointer.t = now;
    pointer.inside = true;
    pushHistory(nx, ny);
  }

  function onPointerDown(e: PointerEvent) {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    canvas.setPointerCapture(e.pointerId);
    setFromEvent(e);
    pointer.held = true;
    impulse(pointer.x, pointer.y);
  }

  function onPointerMove(e: PointerEvent) {
    setFromEvent(e);
  }

  function onPointerUp(e: PointerEvent) {
    pointer.held = false;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
  }

  function onPointerLeave() {
    if (pointer.held) return;
    pointer.inside = false;
  }

  function onKeyDown(e: KeyboardEvent) {
    const target = e.target;
    if (target instanceof HTMLElement) {
      const tag = target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" || target.isContentEditable) {
        return;
      }
    }
    const step = e.shiftKey ? 72 : 28;
    let used = false;
    if (!pointer.inside && (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === " ")) {
      pointer.x = cssW * 0.5;
      pointer.y = cssH * 0.5;
      pointer.inside = true;
      pointer.seen = true;
    }
    if (e.key === "ArrowLeft") {
      pointer.x -= step;
      used = true;
    } else if (e.key === "ArrowRight") {
      pointer.x += step;
      used = true;
    } else if (e.key === "ArrowUp") {
      pointer.y -= step;
      used = true;
    } else if (e.key === "ArrowDown") {
      pointer.y += step;
      used = true;
    } else if (e.key === " ") {
      impulse(pointer.x, pointer.y);
      used = true;
    }
    if (!used) return;
    e.preventDefault();
    pointer.x = clamp(pointer.x, 0, cssW);
    pointer.y = clamp(pointer.y, 0, cssH);
    pointer.vx = 0;
    pointer.vy = 0;
    pushHistory(pointer.x, pointer.y);
  }

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  canvas.addEventListener("pointerleave", onPointerLeave);
  window.addEventListener("keydown", onKeyDown);

  function step(dt: number, field: ResolvedField) {
    const n = alive;
    const align = Math.min(1, (reduced ? 3.2 : 5.5 + field.force * 11) * dt);
    const active = pointer.inside;
    const orbit = active ? (pointer.held ? 26 + field.swirl * 18 : 64 + field.swirl * 120) : 0;
    const tang = field.swirl * (pointer.held ? 420 : 280) * (reduced ? 0.45 : 1);
    const radialGain = 1.35 + field.force * 1.7;

    for (let i = 0; i < n; i++) {
      let dvx = 0;
      let dvy = 0;
      let ang = 0;
      if (active) {
        const dx = pointer.x - x[i];
        const dy = pointer.y - y[i];
        const dist = Math.hypot(dx, dy) || 0.0001;
        const inv = 1 / dist;
        let radial = (dist - orbit) * radialGain;
        radial = clamp(radial, -480, 620);
        const tx = -dy * inv;
        const ty = dx * inv;
        const fall = 260 / (dist + 260);
        dvx = dx * inv * radial + tx * tang;
        dvy = dy * inv * radial + ty * tang;
        dvx += pointer.vx * 0.62 * fall;
        dvy += pointer.vy * 0.62 * fall;
        ang = Math.atan2(dy, dx);
      } else {
        const rx = x[i] - cssW * 0.5;
        const ry = y[i] - cssH * 0.5;
        ang = Math.sin(x[i] * 0.004 + time * 0.45) * Math.PI + Math.cos(y[i] * 0.0035 - time * 0.3) * Math.PI;
        const drift = reduced ? 18 : 42;
        dvx = -ry * 0.18 + Math.cos(ang) * drift;
        dvy = rx * 0.18 + Math.sin(ang) * drift;
      }
      const j = reduced ? 4 : 14;
      dvx += Math.sin(time * 1.6 + seed[i] * 12.3) * j;
      dvy += Math.cos(time * 1.25 + seed[i] * 9.7) * j;
      vx[i] += (dvx - vx[i]) * align;
      vy[i] += (dvy - vy[i]) * align;
      const sp = Math.hypot(vx[i], vy[i]);
      const maxV = reduced ? 420 : 980;
      if (sp > maxV) {
        const s = maxV / sp;
        vx[i] *= s;
        vy[i] *= s;
      }
      x[i] += vx[i] * dt;
      y[i] += vy[i] * dt;
      if (x[i] < 0 || x[i] > cssW || y[i] < 0 || y[i] > cssH) {
        x[i] = ((x[i] % cssW) + cssW) % cssW;
        y[i] = ((y[i] % cssH) + cssH) % cssH;
        skip[i] = 1;
      }
      const u = seed[i] * 0.22 + (ang / (Math.PI * 2) + 0.5) * 0.62 + sp * 0.00025;
      const frac = u - Math.floor(u);
      colorOf[i] = Math.min(BUCKETS - 1, (frac * BUCKETS) | 0);
    }
  }

  function drawParticles(field: ResolvedField) {
    const baseAlpha = field.light
      ? 0.78
      : clamp(0.58 * Math.sqrt(900 / Math.max(alive, 1)), 0.2, 0.66);
    const pulse = 0.62 + 0.38 * (0.5 + 0.5 * Math.sin(time * 2.4));
    const effect = field.effect;
    let alpha = baseAlpha;
    let width = field.light ? 1.35 : 1.45;
    let mode: "line" | "spark" | "dot" = "line";
    if (effect === "pulso") {
      alpha = baseAlpha * (0.55 + pulse);
      width *= 0.7 + pulse;
    } else if (effect === "chispa") {
      alpha = Math.min(0.92, baseAlpha * 1.35);
      width = field.light ? 1.15 : 1.2;
      mode = "spark";
    } else if (effect === "puntos") {
      alpha = Math.min(0.9, baseAlpha * 1.2);
      mode = "dot";
    }
    const passes = effect === "eco" ? 2 : 1;
    ctx.globalCompositeOperation = field.light ? "source-over" : "lighter";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (let pass = 0; pass < passes; pass++) {
      const ox = pass === 0 ? 0 : Math.cos(time * 1.4) * 3.2;
      const oy = pass === 0 ? 0 : Math.sin(time * 1.1) * 3.2;
      const bucketOffset = pass === 0 ? 0 : 8;
      ctx.globalAlpha = pass === 0 ? alpha : alpha * 0.55;
      ctx.lineWidth = pass === 0 ? width : width * 0.85;
      for (let b = 0; b < BUCKETS; b++) {
        let any = false;
        ctx.beginPath();
        const style = colors[(b + bucketOffset) % BUCKETS] ?? "#d5dde6";
        for (let i = 0; i < alive; i++) {
          if (colorOf[i] !== b || skip[i]) continue;
          const dx = x[i] - px[i];
          const dy = y[i] - py[i];
          const mag = Math.hypot(dx, dy) || 1;
          if (mode === "dot") {
            const r = 1.15 + Math.min(mag, 8) * 0.04;
            ctx.moveTo(x[i] + ox + r, y[i] + oy);
            ctx.arc(x[i] + ox, y[i] + oy, r, 0, Math.PI * 2);
          } else if (mode === "spark") {
            const len = Math.min(Math.max(mag, 0.8), 3.2);
            ctx.moveTo(x[i] - (dx / mag) * len + ox, y[i] - (dy / mag) * len + oy);
            ctx.lineTo(x[i] + ox, y[i] + oy);
          } else {
            ctx.moveTo(px[i] + ox, py[i] + oy);
            if (mag < 0.35) ctx.lineTo(x[i] + 0.7 + ox, y[i] + oy);
            else ctx.lineTo(x[i] + (dx / mag) * 0.85 + ox, y[i] + (dy / mag) * 0.85 + oy);
          }
          any = true;
        }
        if (!any) continue;
        if (mode === "dot") {
          ctx.fillStyle = style;
          ctx.fill();
        } else {
          ctx.strokeStyle = style;
          ctx.stroke();
        }
      }
    }

    for (let i = 0; i < alive; i++) {
      px[i] = x[i];
      py[i] = y[i];
      skip[i] = 0;
    }
  }

  function drawPointer(field: ResolvedField, dt: number) {
    ctx.globalCompositeOperation = field.light ? "source-over" : "lighter";
    const count = Math.min(pointer.hist, HISTORY);
    if (pointer.inside && count > 1) {
      ctx.beginPath();
      for (let k = 0; k < count; k++) {
        const idx = (pointer.hist - count + k) % HISTORY;
        const safe = (idx + HISTORY) % HISTORY;
        if (k === 0) ctx.moveTo(hx[safe], hy[safe]);
        else ctx.lineTo(hx[safe], hy[safe]);
      }
      ctx.strokeStyle = field.light ? "rgba(24,28,32,0.55)" : `hsla(${glowHue} 70% 82% / 0.75)`;
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = 0.7;
      ctx.stroke();
    }

    for (const ring of rings) {
      if (!ring.active) continue;
      ring.age += dt;
      const life = ring.age / 0.62;
      if (life >= 1) {
        ring.active = false;
        continue;
      }
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, 10 + life * 240, 0, Math.PI * 2);
      ctx.strokeStyle = field.light
        ? `hsla(${ring.hue} 40% 24% / ${1 - life})`
        : `hsla(${ring.hue} 70% 76% / ${1 - life})`;
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.9;
      ctx.stroke();
    }

    if (!pointer.inside) {
      ctx.globalAlpha = 1;
      return;
    }
    ctx.globalAlpha = field.light ? 0.9 : 0.85;
    ctx.beginPath();
    ctx.arc(pointer.x, pointer.y, pointer.held ? 5 : 7, 0, Math.PI * 2);
    ctx.strokeStyle = field.light ? "rgba(20,24,28,0.8)" : `hsla(${glowHue} 40% 96% / 0.9)`;
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  function frame(now: number) {
    if (stopped) return;
    const dt = last === 0 ? 0.016 : Math.min(0.033, (now - last) / 1000);
    last = now;
    time += dt;
    if (needsResize) {
      needsResize = false;
      resize();
    }
    const field = getField();
    ensureCount(field.count);
    rebuildColors(field);
    if (bgPainted !== field.background) paintSolid(field.background);

    pointer.vx *= Math.exp(-7 * dt);
    pointer.vy *= Math.exp(-7 * dt);

    const fade = 1 - Math.pow(field.keep, dt * 60);
    ctx.setTransform(canvas.width / cssW, 0, 0, canvas.height / cssH, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = hexToRgba(field.background, fade);
    ctx.fillRect(0, 0, cssW, cssH);

    step(dt, field);
    drawParticles(field);
    drawPointer(field, dt);

    raf = requestAnimationFrame(frame);
  }

  const observer = new ResizeObserver(() => {
    needsResize = true;
  });
  observer.observe(canvas);
  resize();
  needsResize = false;
  const initial = getField();
  rebuildColors(initial);
  paintSolid(initial.background);
  ensureCount(initial.count);
  raf = requestAnimationFrame(frame);

  return {
    reset,
    capture: () =>
      new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), "image/png");
      }),
    stop: () => {
      stopped = true;
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onMotion);
      observer.disconnect();
    },
  };
}

function hexToRgba(hex: string, alpha: number): string {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
