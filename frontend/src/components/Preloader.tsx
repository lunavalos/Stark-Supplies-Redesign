'use client';

import React, { useEffect, useRef, useState } from 'react';

// Pixel-traced outer silhouette of /images/stark-supplies-slw-escudo.webp (viewBox 0 0 268 333)
const OUTER_SHIELD_PATH =
  'M141 0L144 19L148 30L159 22L195 6L183 35L182 46L184 48L184 53L187 61L195 69L199 71L210 74L228 75L222 93L216 102L216 104L244 117L267 132L267 137L261 163L252 189L240 215L226 239L208 264L179 295L156 316L134 332L124 326L98 305L69 276L50 252L36 231L15 189L6 163L0 137L0 132L7 127L23 117L40 109L51 88L64 70L80 54L91 46L104 39L113 24L124 13L140 1Z';

// Interior Stark crest details (wolf head, mane/jaw, and crossed industrial tools)
const INNER_STROKE_PATHS = [
  'M130 24L133 25L135 30L138 45L140 44L140 42L145 44L152 44L160 36L170 30L170 43L167 50L171 53L173 61L172 62L172 59L167 53L162 51L137 51L136 53L131 53L130 55L126 56L126 58L130 58L132 60L134 59L135 61L124 65L102 83L94 94L96 96L98 94L104 94L108 92L91 109L92 110L89 112L83 124L81 125L82 126L79 129L75 146L73 148L74 151L71 163L69 158L70 157L67 154L68 151L66 150L67 148L65 144L67 142L64 136L65 122L61 122L58 126L58 122L60 121L59 119L61 118L61 115L63 113L62 110L65 107L65 103L67 103L66 101L68 101L67 99L74 91L73 89L76 89L76 86L77 88L80 85L78 84L79 81L82 81L89 71L83 71L82 68L84 68L85 66L87 67L88 64L92 62L91 60L99 56L99 54L104 53L104 51L106 52L109 50L108 56L110 58L119 36L127 26L128 27L130 25Z',
  'M191 80L191 82L193 81L197 84L198 83L204 86L210 86L210 90L202 100L189 107L152 117L148 119L140 128L139 138L143 144L150 147L159 146L170 142L173 139L175 140L175 144L165 164L155 176L153 176L152 179L149 180L142 188L140 187L133 195L130 196L125 199L122 196L121 197L118 195L109 186L110 185L107 183L105 179L106 178L104 177L104 171L102 169L102 156L104 147L106 146L105 145L110 134L122 119L120 117L108 120L106 118L114 109L115 110L117 107L130 102L176 101L187 99L193 95L195 90L190 81Z',
  'M113 233L133 253L136 253L157 233L157 235L137 255L139 259L153 272L157 276L156 278L135 257L114 278L113 276L133 255L112 234Z',
];

const VIEWBOX_W = 268;
const VIEWBOX_H = 333;
// Largest inscribed circle inside the Stark shield (zoom entry point, matching Baztan Race)
const ORIGIN_X = 0.4925;
const ORIGIN_Y = 0.5285;
const RADIUS = 0.3304;

// cubic-bezier(0.65, 0, 0.35, 1) approximation (Baztan --bz-ease-in-out)
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// cubic-bezier(0.16, 1, 0.3, 1) approximation (Baztan --bz-ease-out)
function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

interface PreloaderProps {
  onRevealed?: () => void;
}

export default function Preloader({ onRevealed }: PreloaderProps) {
  const [isDone, setIsDone] = useState(false);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const strokesGroupRef = useRef<SVGGElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('stark-revealed');
      onRevealed?.();
      setIsDone(true);
      return;
    }

    // Exact Baztan Race timings: MIN (950ms) + HOLD (200ms) + ZOOM (800ms) ≈ 1.95s
    const LOGO_IN_MS = 700;
    const DRAW_MS = 750;
    const FILL_DELAY_MS = 450;
    const FILL_MS = 450;
    const MIN_MS = 950;
    const MAX_MS = 2000;
    const HOLD_MS = 200;
    const ZOOM_MS = 800;

    const canvas = canvasRef.current;
    const veilEl = veilRef.current;
    const logoEl = logoRef.current;
    const fillEl = fillRef.current;
    const strokesEl = strokesGroupRef.current;

    if (!canvas || !logoEl || !fillEl || !strokesEl) {
      root.classList.add('stark-revealed');
      onRevealed?.();
      setIsDone(true);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx || typeof Path2D === 'undefined') {
      root.classList.add('stark-revealed');
      onRevealed?.();
      setIsDone(true);
      return;
    }

    const strokePaths = Array.from(strokesEl.querySelectorAll('path'));
    const shieldPath2D = new Path2D(OUTER_SHIELD_PATH);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = window.innerWidth;
    let h = window.innerHeight;
    let boxLeft = 0;
    let boxTop = 0;
    let unit = 1;
    let entryX = w / 2;
    let entryY = h / 2;
    let maxScale = 12;

    function resize() {
      if (!canvas) return;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    function drawVeil(k: number) {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#070c14';
      ctx.fillRect(0, 0, w, h);
      if (!k) return;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.setTransform(
        dpr * unit * k,
        0,
        0,
        dpr * unit * k,
        dpr * (entryX + (boxLeft - entryX) * k),
        dpr * (entryY + (boxTop - entryY) * k)
      );
      ctx.fill(shieldPath2D, 'evenodd');
    }

    function openPortal() {
      if (!logoEl) return;
      if (w !== window.innerWidth || h !== window.innerHeight) resize();
      const boxW = logoEl.offsetWidth;
      const boxH = logoEl.offsetHeight;
      boxLeft = (w - boxW) / 2;
      boxTop = (h - boxH) / 2;
      unit = boxW / VIEWBOX_W;
      entryX = boxLeft + boxW * ORIGIN_X;
      entryY = boxTop + boxH * ORIGIN_Y;
      const far = Math.max(
        Math.hypot(entryX, entryY),
        Math.hypot(w - entryX, entryY),
        Math.hypot(entryX, h - entryY),
        Math.hypot(w - entryX, h - entryY)
      );
      maxScale = (far / (boxH * RADIUS)) * 1.15;
      drawVeil(1);
    }

    // Initialize full dark canvas immediately and hide static fallback veil
    resize();
    drawVeil(0);
    canvas.style.display = 'block';
    if (veilEl) veilEl.style.visibility = 'hidden';
    window.addEventListener('resize', resize);

    // Readiness gate: fonts + shield graphic + hero video first frame (bounded by MAX_MS)
    let assetsReady = false;
    let pending = 3;
    const markOneReady = () => {
      pending -= 1;
      if (pending <= 0) assetsReady = true;
    };

    (document.fonts?.ready ?? Promise.resolve()).then(markOneReady, markOneReady);

    const shieldImg = imgRef.current;
    if (shieldImg && shieldImg.decode) {
      shieldImg.decode().then(markOneReady, markOneReady);
    } else {
      markOneReady();
    }

    const heroVideo = document.querySelector('video');
    if (!heroVideo || heroVideo.readyState >= 2) {
      markOneReady();
    } else {
      const onVidReady = () => {
        heroVideo.removeEventListener('loadeddata', onVidReady);
        heroVideo.removeEventListener('error', onVidReady);
        markOneReady();
      };
      heroVideo.addEventListener('loadeddata', onVidReady, { once: true });
      heroVideo.addEventListener('error', onVidReady, { once: true });
    }

    // Single synchronized master timeline (0ms drift between stroke, fill, hold, and zoom)
    const t0 = performance.now();
    let tReveal: number | null = null;
    let zoomTriggered = false;
    let heroTriggered = false;
    let rafId = 0;

    function tick(now: number) {
      const elapsed = now - t0;

      if (tReveal === null) {
        // 1. Logo entrance (0 -> 700ms)
        const pIn = Math.min(1, elapsed / LOGO_IN_MS);
        const eIn = easeOutExpo(pIn);
        let scale = 0.9 + 0.1 * eIn;

        // 2. Stroke draw (0 -> 750ms)
        const pDraw = Math.min(1, elapsed / DRAW_MS);
        const dashOffset = String(1 - easeInOutCubic(pDraw));
        for (let i = 0; i < strokePaths.length; i++) {
          strokePaths[i].style.strokeDashoffset = dashOffset;
        }

        // 3. Bottom-to-top fill wipe (450ms -> 900ms)
        const pFill = Math.max(0, Math.min(1, (elapsed - FILL_DELAY_MS) / FILL_MS));
        const topInset = (1 - easeInOutCubic(pFill)) * 100;
        if (fillEl) {
          fillEl.style.clipPath = `inset(${topInset.toFixed(2)}% 0 0 0)`;
        }

        // Gentle breathing if waiting past MIN_MS for slow network
        if (elapsed >= MIN_MS && !assetsReady && elapsed < MAX_MS) {
          const wPhase = (elapsed - MIN_MS) / 1100;
          scale = 1 + 0.035 * Math.sin(wPhase * Math.PI);
        }

        if (logoEl) {
          logoEl.style.opacity = String(eIn);
          logoEl.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(4)})`;
        }

        // Trigger reveal as soon as MIN_MS has elapsed and assets are ready (or MAX_MS cap)
        if ((elapsed >= MIN_MS && assetsReady) || elapsed >= MAX_MS) {
          tReveal = now;
          if (logoEl) {
            // Lock at exact 1.0 scale so cutout matches pixel-for-pixel
            logoEl.style.transform = 'translate(-50%, -50%) scale(1)';
          }
          openPortal();
        }

        rafId = requestAnimationFrame(tick);
        return;
      }

      // Phase B: Reveal Hold (0 -> HOLD_MS) + Deep Zoom (HOLD_MS -> HOLD_MS + ZOOM_MS)
      const sinceReveal = now - tReveal;

      // Fade out Stark logo over 240ms while revealing the cutout window underneath
      const logoFade = Math.max(0, 1 - sinceReveal / 240);
      if (logoEl) {
        logoEl.style.opacity = String(logoFade);
      }

      if (sinceReveal >= HOLD_MS) {
        if (!zoomTriggered) {
          zoomTriggered = true;
          root.classList.add('stark-zooming');
        }

        const pZoom = Math.min(1, (sinceReveal - HOLD_MS) / ZOOM_MS);
        // Cubic ease-in for logarithmic camera dive through the shield
        const k = 1 + (maxScale - 1) * (pZoom * pZoom * pZoom);
        drawVeil(k);

        // Trigger Hero title & UI animations right as the preloader jump clears the screen
        if (pZoom >= 0.85 && !heroTriggered) {
          heroTriggered = true;
          root.classList.add('stark-revealed');
          document.dispatchEvent(new CustomEvent('stark:reveal'));
          onRevealed?.();
        }

        // Smoothly dissolve canvas over the final 150ms (650ms -> 800ms of zoom, matching Baztan)
        if (canvas) {
          if (pZoom > 0.8125) {
            const fadeOut = 1 - (pZoom - 0.8125) / 0.1875;
            canvas.style.opacity = String(Math.max(0, fadeOut));
          } else {
            canvas.style.opacity = '1';
          }
        }

        if (pZoom >= 1) {
          if (!heroTriggered) {
            heroTriggered = true;
            root.classList.add('stark-revealed');
            document.dispatchEvent(new CustomEvent('stark:reveal'));
            onRevealed?.();
          }
          setIsDone(true);
          return;
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      root.classList.add('stark-revealed');
    };
  }, [onRevealed]);

  if (isDone) return null;

  return (
    <div
      id="stark-loader"
      className="fixed inset-0 z-[9999] pointer-events-none"
      aria-hidden="true"
    >
      {/* Static dark veil guarantees zero flash on SSR before canvas initializes */}
      <div ref={veilRef} className="absolute inset-0 w-full h-full bg-[#070c14]" />

      {/* High-DPI canvas veil with Stark shield portal punch-through */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full hidden"
      />

      {/* Centered Stark Shield Logo matching exact 268:333 aspect ratio */}
      <div
        ref={logoRef}
        style={{
          height: 'clamp(180px, 32vh, 300px)',
          aspectRatio: '268 / 333',
          opacity: 0,
          transform: 'translate(-50%, -50%) scale(0.9)',
        }}
        className="absolute left-1/2 top-1/2 will-change-transform"
      >
        {/* Bottom-to-top fill layer (exact Stark Escudo) */}
        <div
          ref={fillRef}
          style={{ clipPath: 'inset(100% 0 0 0)' }}
          className="absolute inset-0 w-full h-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src="/images/stark-supplies-slw-escudo.webp"
            alt=""
            decoding="sync"
            fetchPriority="high"
            className="w-full h-full block object-contain"
          />
        </div>

        {/* Crisp gold stroke trace layer */}
        <svg
          viewBox="0 0 268 333"
          focusable="false"
          className="absolute inset-0 w-full h-full overflow-visible"
        >
          <g
            ref={strokesGroupRef}
            fill="none"
            stroke="#F9B233"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path
              pathLength={1}
              d={OUTER_SHIELD_PATH}
              style={{ strokeDasharray: '1 1', strokeDashoffset: 1 }}
            />
            {INNER_STROKE_PATHS.map((d, idx) => (
              <path
                key={idx}
                pathLength={1}
                d={d}
                style={{ strokeDasharray: '1 1', strokeDashoffset: 1 }}
              />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
