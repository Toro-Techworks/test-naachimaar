"use client";

import { motion } from "framer-motion";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

const points = [
  { year: "2021 - 2022", value: 51 },
  { year: "2022 - 2023", value: 108 },
  { year: "2023 - 2024", value: 36 },
  { year: "2024 - 2025", value: 61 },
  { year: "2025 - 2026", value: 64 },
];

function formatCr(n: number) {
  return `₹${n.toLocaleString("en-IN")} Cr`;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function useCountUp(enabled: boolean, to: number, durationMs = 1900) {
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      setV(Math.round(to * easeOutCubic(t)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [enabled, to, durationMs]);

  return v;
}

function buildPath(width: number, height: number, pad = 26) {
  const xs = points.map(
    (_, i) => pad + (i * (width - pad * 2)) / (points.length - 1),
  );
  const ysRaw = points.map((p) => p.value);
  const min = Math.min(...ysRaw);
  const max = Math.max(...ysRaw);
  const range = max - min || 1;
  const paddedMin = min - range * 0.12;
  const paddedMax = max + range * 0.12;
  const ys = ysRaw.map((v) => {
    const t = (v - paddedMin) / (paddedMax - paddedMin || 1);
    return pad + (1 - t) * (height - pad * 2);
  });
  const d = xs
    .map((x, i) => `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${ys[i].toFixed(2)}`)
    .join(" ");
  return { d, xs, ys };
}

export function GrowthSection() {
  const { d, xs, ys } = useMemo(() => buildPath(720, 280), []);
  const [animated, setAnimated] = useState(true);
  const [countsOn, setCountsOn] = useState(false);
  const [drawOn, setDrawOn] = useState(false);
  const [pathLen, setPathLen] = useState<number>(0);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const media =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    const apply = () => setAnimated(!(media?.matches ?? false));
    apply();
    media?.addEventListener?.("change", apply);
    return () => media?.removeEventListener?.("change", apply);
  }, []);

  useEffect(() => {
    const el = document.getElementById("growth");
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setCountsOn(true);
          setDrawOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.28 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    try {
      setPathLen(el.getTotalLength());
    } catch {
      setPathLen(0);
    }
  }, [d]);

  const counts = points.map((p) => useCountUp(countsOn, p.value));

  return (
    <div className="grid gap-12 md:grid-cols-2 items-start">
      <div className="flex flex-col gap-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-accent">
          Strong recovery and growth post-pandemic
        </p>
        <ul className="grid gap-4">
          {counts.map((val, idx) => (
            <li
              key={points[idx].year}
              className="flex items-baseline justify-between rounded-2xl border border-black/[0.06] bg-white px-6 py-5 shadow-sm"
            >
              <span className="text-base font-semibold text-brand-navy">
                {points[idx].year}
              </span>
              <span className="text-base font-semibold text-brand-accent">
                {formatCr(val)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mt-2 min-h-[380px] rounded-2xl border border-black/[0.06] bg-white p-8 shadow-sm md:mt-6"
      >
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-navy/60">
            Turnover (₹ Cr)
          </p>
          <div className="h-px w-14 bg-brand-accent" />
        </div>

        <div className="pb-6">
          <svg
          viewBox="0 0 720 280"
          className="mt-6 h-[300px] w-full"
          role="img"
          aria-label="Company growth line chart"
        >
          <defs>
            <linearGradient id="snecLine" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#F7A223" stopOpacity="0.35" />
              <stop offset="1" stopColor="#F7A223" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Base line */}
          <path
            d={d}
            fill="none"
            stroke="url(#snecLine)"
            strokeWidth="4"
            opacity="0.28"
          />

          {/* Smooth single-line draw (progress meter) */}
          {pathLen > 0 ? (
            <motion.path
              ref={pathRef}
              d={d}
              fill="none"
              stroke="#F7A223"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ strokeDashoffset: pathLen }}
              animate={
                animated
                  ? drawOn
                    ? { strokeDashoffset: [pathLen, 0] }
                    : { strokeDashoffset: pathLen }
                  : { strokeDashoffset: 0 }
              }
              transition={
                animated && drawOn
                  ? {
                      duration: 2.6,
                      ease: "easeInOut",
                      repeat: Infinity,
                      repeatType: "loop",
                    }
                  : { duration: 0 }
              }
              style={{
                filter: "drop-shadow(0 0 6px rgba(247,162,35,0.4))",
                strokeDasharray: `${pathLen}`,
              }}
            />
          ) : (
            <path
              ref={pathRef}
              d={d}
              fill="none"
              stroke="#F7A223"
              strokeWidth="4"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 6px rgba(247,162,35,0.4))" }}
            />
          )}

          {/* Dots (minimal, clean) */}
          {points.map((p, i) => (
            <g key={p.year}>
              <circle
                cx={xs[i]}
                cy={ys[i]}
                r="7"
                fill="#061830"
                stroke="rgba(247,162,35,0.95)"
                strokeWidth="3"
              />
              <motion.circle
                cx={xs[i]}
                cy={ys[i]}
                r="7"
                fill="transparent"
                stroke="rgba(247,162,35,0.95)"
                strokeWidth="3"
                initial={false}
                animate={
                  animated && drawOn
                    ? { scale: [0.9, 1], opacity: [0, 1] }
                    : { scale: 1, opacity: 1 }
                }
                transition={
                  animated && drawOn
                    ? { duration: 0.4, ease: "easeOut", delay: 0.35 + i * 0.22 }
                    : { duration: 0 }
                }
                style={{ transformOrigin: `${xs[i]}px ${ys[i]}px` }}
              />
              <circle
                cx={xs[i]}
                cy={ys[i]}
                r="10.5"
                fill="transparent"
                stroke="rgba(247,162,35,0.28)"
                strokeWidth="2"
              />
              <text
                x={xs[i]}
                y={270}
                textAnchor="middle"
                fontSize="12"
                fill="rgba(6,24,48,0.65)"
              >
                {p.year}
              </text>
            </g>
          ))}
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

