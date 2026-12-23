'use client';

import { useEffect, useRef } from 'react';

const DESKTOP_MARGIN = 28;
const MOBILE_MARGIN = 14;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const parseRgb = (value, fallback) => {
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!probe || !value) return fallback;
  probe.fillStyle = '#000000';
  probe.fillStyle = String(value);
  const resolved = probe.fillStyle;
  if (resolved.startsWith('#') && resolved.length === 7) {
    return [
      parseInt(resolved.slice(1, 3), 16),
      parseInt(resolved.slice(3, 5), 16),
      parseInt(resolved.slice(5, 7), 16),
    ];
  }
  const match = resolved.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (match) return [Number(match[1]), Number(match[2]), Number(match[3])];
  return fallback;
};

const rgba = (rgb, alpha) =>
  `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${clamp(alpha, 0, 1).toFixed(3)})`;

const buildRoundedOutline = (width, height, radius, stepPx = 18) => {
  const r = clamp(radius, 0, Math.min(width, height) * 0.5);
  const iw = Math.max(0, width - r * 2);
  const ih = Math.max(0, height - r * 2);
  const arcLen = (Math.PI * 0.5) * r;
  const segments = [
    { type: 'line', x0: r, y0: 0, x1: r + iw, y1: 0, nx: 0, ny: -1, len: iw },
    { type: 'arc', cx: r + iw, cy: r, a0: -Math.PI * 0.5, a1: 0, len: arcLen },
    { type: 'line', x0: width, y0: r, x1: width, y1: r + ih, nx: 1, ny: 0, len: ih },
    { type: 'arc', cx: r + iw, cy: r + ih, a0: 0, a1: Math.PI * 0.5, len: arcLen },
    { type: 'line', x0: r + iw, y0: height, x1: r, y1: height, nx: 0, ny: 1, len: iw },
    { type: 'arc', cx: r, cy: r + ih, a0: Math.PI * 0.5, a1: Math.PI, len: arcLen },
    { type: 'line', x0: 0, y0: r + ih, x1: 0, y1: r, nx: -1, ny: 0, len: ih },
    { type: 'arc', cx: r, cy: r, a0: Math.PI, a1: Math.PI * 1.5, len: arcLen },
  ];

  const points = [];
  let total = 0;
  for (const seg of segments) {
    if (seg.len <= 0.1) continue;
    const minSteps = seg.type === 'arc' ? 6 : 2;
    const count = Math.max(minSteps, Math.ceil(seg.len / stepPx));
    for (let i = 0; i < count; i++) {
      const t = i / count;
      if (seg.type === 'line') {
        points.push({
          x: seg.x0 + (seg.x1 - seg.x0) * t,
          y: seg.y0 + (seg.y1 - seg.y0) * t,
          nx: seg.nx,
          ny: seg.ny,
          dist: total + seg.len * t,
        });
      } else {
        const a = seg.a0 + (seg.a1 - seg.a0) * t;
        points.push({
          x: seg.cx + Math.cos(a) * r,
          y: seg.cy + Math.sin(a) * r,
          nx: Math.cos(a),
          ny: Math.sin(a),
          dist: total + seg.len * t,
        });
      }
    }
    total += seg.len;
  }

  return { points, total: Math.max(1, total) };
};

const waveNoise = (s, time, seed) =>
  Math.sin(s * 0.045 + time * 3.1 + seed) * 0.5 +
  Math.sin(s * 0.11 - time * 4.7 + seed * 1.7) * 0.32 +
  Math.sin(s * 0.23 + time * 7.3 + seed * 2.9) * 0.18;

const ElectricBorder = ({
  children,
  color = '#5227FF',
  glowColor,
  speed = 1,
  chaos = 0.5,
  spread = 0.5,
  thickness = 1.5,
  strands = 3,
  glow = 0.5,
  intensity = 1,
  arcs = 1,
  flicker = 0.4,
  borderRadius = 24,
  offset = 0,
  active = true,
  intro = true,
  interactive = true,
  cursorRadius = 150,
  theme = 'dark',
  className = '',
  style,
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const wakeRef = useRef(null);

  const settings = {
    color,
    glowColor: glowColor || color,
    speed: Math.max(0, speed),
    chaos: clamp(chaos, 0, 2),
    spread: clamp(spread, 0, 2),
    thickness: Math.max(0.5, thickness),
    strands: clamp(Math.round(strands), 1, 4),
    glow: clamp(glow, 0, 3),
    intensity: Math.max(0, intensity),
    arcs: Math.max(0, arcs),
    flicker: clamp(flicker, 0, 1),
    borderRadius: Math.max(0, borderRadius),
    offset,
    active,
    intro,
    interactive,
    cursorRadius: Math.max(1, cursorRadius),
    light: theme === 'light',
  };

  const settingsRef = useRef(settings);
  useEffect(() => {
    settingsRef.current = settings;
    wakeRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!container || !canvas || !ctx) return undefined;

    const reduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const state = {
      width: 1,
      height: 1,
      margin: DESKTOP_MARGIN,
      dpr: 1,
      outline: buildRoundedOutline(1, 1, 0),
      time: Math.random() * 50,
      reveal: settingsRef.current.intro && !reduced ? 0 : 1,
      visible: true,
      pageVisible: document.visibilityState !== 'hidden',
      pointerX: -9999,
      pointerY: -9999,
      pointerInside: false,
      colorKey: '',
      baseRgb: [56, 189, 248],
      glowRgb: [129, 140, 248],
    };

    let raf = 0;
    let last = 0;
    let alive = true;

    const syncColors = (s) => {
      const key = `${s.color}|${s.glowColor}`;
      if (state.colorKey === key) return;
      state.colorKey = key;
      state.baseRgb = parseRgb(s.color, [56, 189, 248]);
      state.glowRgb = parseRgb(s.glowColor, state.baseRgb);
    };

    const drawStrand = (s, strokeColor, lineWidth, alpha, amp, seed, t) => {
      const { points } = state.outline;
      if (points.length < 3 || alpha <= 0.004) return;
      const count = points.length;
      ctx.beginPath();
      for (let i = 0; i <= count; i++) {
        const pt = points[i % count];
        let jitter = waveNoise(pt.dist, t, seed) * amp;
        if (s.interactive && state.pointerInside && !reduced) {
          const dx = pt.x - state.pointerX;
          const dy = pt.y - state.pointerY;
          const distSq = dx * dx + dy * dy;
          const rad = s.cursorRadius;
          if (distSq < rad * rad) {
            const pull = (1 - Math.sqrt(distSq) / rad) * 4.5 * s.spread;
            jitter += Math.sin(pt.dist * 0.25 - t * 12) * pull;
          }
        }
        const x = state.margin + pt.x + pt.nx * (s.offset + jitter);
        const y = state.margin + pt.y + pt.ny * (s.offset + jitter);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = rgba(strokeColor, alpha);
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const render = () => {
      const s = settingsRef.current;
      if (!s.active) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      syncColors(s);
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      ctx.clearRect(0, 0, state.width + state.margin * 2, state.height + state.margin * 2);

      const flickerWave =
        1 -
        s.flicker *
          0.18 *
          (0.5 + 0.5 * Math.sin(state.time * 13.7) * Math.cos(state.time * 5.3));
      const master = clamp(s.intensity * state.reveal * flickerWave, 0, 1.5);
      const baseAmp = (1.6 + s.chaos * 4.2) * (0.45 + s.spread * 0.55);
      const glowScale = s.light ? 0.58 : 1;

      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // Soft outer aura using crisp rounded rect strokes (fast in Canvas 2D)
      const r = clamp(
        s.borderRadius,
        0,
        Math.min(state.width, state.height) * 0.5
      );
      if (s.glow > 0) {
        const layers = [
          { w: 18 * s.glow, a: 0.08 * glowScale, rgb: state.glowRgb },
          { w: 10 * s.glow, a: 0.14 * glowScale, rgb: state.glowRgb },
          { w: 5 * s.glow, a: 0.24 * glowScale, rgb: state.baseRgb },
        ];
        for (const layer of layers) {
          ctx.beginPath();
          ctx.roundRect(state.margin, state.margin, state.width, state.height, r);
          ctx.strokeStyle = rgba(layer.rgb, layer.a * master);
          ctx.lineWidth = layer.w;
          ctx.stroke();
        }
      }

      // Subtle steady inner rim
      ctx.beginPath();
      ctx.roundRect(state.margin, state.margin, state.width, state.height, r);
      ctx.strokeStyle = rgba(state.baseRgb, (s.light ? 0.42 : 0.65) * master);
      ctx.lineWidth = s.thickness;
      ctx.stroke();

      // Animated electric strands
      const strandCount = Math.max(1, Math.min(s.strands, 3));
      for (let i = 0; i < strandCount; i++) {
        const strandRgb = i === 0 ? state.baseRgb : state.glowRgb;
        const strandAlpha =
          (i === 0 ? (s.light ? 0.62 : 0.85) : s.light ? 0.36 : 0.48) * master;
        const strandAmp = baseAmp * (i === 0 ? 0.75 : 1.05 + i * 0.2);
        const strandWidth = Math.max(0.7, s.thickness * (i === 0 ? 1.1 : 0.75));
        drawStrand(
          s,
          strandRgb,
          strandWidth,
          strandAlpha,
          strandAmp,
          i * 11.7,
          state.time * (1 + i * 0.22)
        );
      }

      // Optional bright traveling highlight arc (faded smoothly at both ends to prevent corner seam artifacts)
      if (s.arcs > 0 && !reduced) {
        const { points } = state.outline;
        const count = points.length;
        const arcLen = Math.max(8, Math.round(count * 0.12));
        const head = ((state.time * 0.18) % 1) * count;
        const startIdx = Math.floor(head);
        const arcPts = [];
        for (let i = 0; i < arcLen; i++) {
          const pt = points[(startIdx + i) % count];
          const jitter = waveNoise(pt.dist, state.time * 2.2, 23.1) * baseAmp * 0.55;
          arcPts.push({
            x: state.margin + pt.x + pt.nx * (s.offset + jitter),
            y: state.margin + pt.y + pt.ny * (s.offset + jitter),
          });
        }
        const first = arcPts[0];
        const lastPt = arcPts[arcPts.length - 1];
        const grad = ctx.createLinearGradient(first.x, first.y, lastPt.x, lastPt.y);
        const arcColor = s.light ? state.baseRgb : [255, 255, 255];
        const arcPeak = (s.light ? 0.52 : 0.72) * master;
        grad.addColorStop(0, rgba(arcColor, 0));
        grad.addColorStop(0.5, rgba(arcColor, arcPeak));
        grad.addColorStop(1, rgba(arcColor, 0));
        ctx.beginPath();
        arcPts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.thickness * 1.1;
        ctx.stroke();
      }
    };

    const canAnimate = () =>
      alive &&
      state.visible &&
      state.pageVisible &&
      settingsRef.current.active &&
      !reduced;

    const frame = (now) => {
      raf = 0;
      if (!state.visible || !state.pageVisible || !alive) return;
      const dt = last ? clamp((now - last) / 1000, 0.001, 0.05) : 1 / 60;
      last = now;
      const s = settingsRef.current;

      if (!reduced) {
        state.time += dt * s.speed * 0.9;
        if (s.intro && state.reveal < 1) {
          state.reveal = Math.min(1, state.reveal + dt / 0.55);
        } else if (!s.intro) {
          state.reveal = 1;
        }
      } else {
        state.reveal = 1;
      }

      render();
      if (canAnimate()) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const wake = () => {
      if (!raf && state.visible && state.pageVisible && alive) {
        if (reduced) render();
        else raf = requestAnimationFrame(frame);
      }
    };
    wakeRef.current = wake;

    const resize = () => {
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      const narrow = window.innerWidth <= 768;
      const margin = window.innerWidth < 1024 ? MOBILE_MARGIN : DESKTOP_MARGIN;
      const dpr = Math.min(window.devicePixelRatio || 1, narrow ? 1.25 : 2);
      state.width = width;
      state.height = height;
      state.margin = margin;
      state.dpr = dpr;
      state.outline = buildRoundedOutline(
        width,
        height,
        settingsRef.current.borderRadius,
        narrow ? 12 : 16
      );
      canvas.width = Math.max(1, Math.round((width + margin * 2) * dpr));
      canvas.height = Math.max(1, Math.round((height + margin * 2) * dpr));
      canvas.style.width = `${width + margin * 2}px`;
      canvas.style.height = `${height + margin * 2}px`;
      canvas.style.top = `${-margin}px`;
      canvas.style.left = `${-margin}px`;
      if (state.visible && state.pageVisible) render();
      wake();
    };

    const onPointerMove = (event) => {
      if (!state.visible || !state.pageVisible || !settingsRef.current.interactive) return;
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      state.pointerX = x;
      state.pointerY = y;
      state.pointerInside =
        x >= -state.margin &&
        y >= -state.margin &&
        x <= rect.width + state.margin &&
        y <= rect.height + state.margin;
    };

    const onPointerLeave = () => {
      state.pointerInside = false;
    };

    const onVisibility = () => {
      state.pageVisible = document.visibilityState !== 'hidden';
      last = 0;
      if (state.pageVisible) wake();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersection = new IntersectionObserver((entries) => {
      state.visible = entries.some((entry) => entry.isIntersecting);
      if (state.visible) {
        last = 0;
        wake();
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    intersection.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);
    resize();

    return () => {
      alive = false;
      wakeRef.current = null;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative isolate ${className}`.trim()}
      style={{ borderRadius, ...style }}
    >
      {children}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute z-[1] block"
        style={{ top: -DESKTOP_MARGIN, left: -DESKTOP_MARGIN }}
        aria-hidden="true"
      />
    </div>
  );
};

export default ElectricBorder;
