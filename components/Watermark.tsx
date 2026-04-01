"use client";

export function Watermark({
  text = "SNEC",
  className = "",
  opacity = 0.05,
}: {
  text?: string;
  className?: string;
  opacity?: number;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[22vw] font-bold tracking-tight text-brand-navy"
        style={{ opacity }}
      >
        {text}
      </div>
    </div>
  );
}

