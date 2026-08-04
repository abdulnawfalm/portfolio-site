"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { site } from "@/components/Site";

export default function IdBadge() {
  const rootRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const s1 = strapRef.current;
    const s2 = cardRef.current;
    if (!root || !s1 || !s2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let a1 = 0,
      v1 = 0,
      a2 = 0,
      v2 = 0,
      drag = false,
      t0 = performance.now(),
      raf = 0;

    const K1 = 0.02,
      D1 = 0.055,
      K2 = 0.055,
      D2 = 0.115,
      MAX = 42;

    const angleTo = (px: number, py: number) => {
      const r = root.getBoundingClientRect();
      const ax = r.left + r.width / 2;
      const deg =
        (Math.atan2(px - ax, Math.max(py - r.top, 40)) * 180) / Math.PI;
      return Math.max(-MAX, Math.min(MAX, deg));
    };

    const down = (e: PointerEvent) => {
      drag = true;
      root.dataset.dragging = "true";
      root.setPointerCapture?.(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const n = angleTo(e.clientX, e.clientY);
      v1 = (n - a1) * 0.55;
      a1 = n;
    };
    const up = () => {
      drag = false;
      root.dataset.dragging = "false";
    };

    root.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    const loop = (t: number) => {
      const dt = Math.min((t - t0) / 16.667, 2.2);
      t0 = t;
      if (!drag) {
        v1 += (-K1 * a1 - D1 * v1) * dt;
        v1 += Math.sin(t / 1500) * 0.0022 * dt; // ambient breath
        a1 += v1 * dt;
      }
      v2 += (v1 - v2) * 0.075 * dt; // card lags the strap
      v2 += (-K2 * a2 - D2 * v2) * dt;
      a2 += v2 * dt;
      s1.style.transform = `rotate(${a1.toFixed(3)}deg)`;
      s2.style.transform = `rotate(${a2.toFixed(3)}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  const c = site.card;

  return (
    <div className="select-none">
      <div
        ref={rootRef}
        data-dragging="false"
        className="group relative w-[min(300px,78vw)] cursor-grab touch-none data-[dragging=true]:cursor-grabbing"
      >
        {/* segment 1 — strap */}
        <div ref={strapRef} className="origin-top will-change-transform">
          <div className="relative flex h-[104px] justify-center lg:h-[132px]">
            <div className="relative w-[34px] rounded-sm bg-[linear-gradient(90deg,#141418_0%,#2a2a30_42%,#141418_100%)] after:absolute after:bottom-3 after:left-1/2 after:size-[5px] after:-translate-x-1/2 after:rounded-full after:bg-[#4a4a52]" />
            <div className="pointer-events-none absolute -bottom-[58px] left-1/2 z-20 -translate-x-1/2">
              <svg width="54" height="92" viewBox="0 0 64 96" fill="none" aria-hidden>
                <path
                  d="M14 6 L50 6 L37 33 Q32 40 27 33 Z"
                  stroke="#17171b"
                  strokeWidth="5.5"
                  strokeLinejoin="round"
                />
                <rect x="25" y="31" width="14" height="12" rx="5" fill="#17171b" />
                <path
                  d="M32 43 L32 68 Q32 86 19 86 Q7 86 7 73 Q7 63 16 61"
                  stroke="#17171b"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* segment 2 — cards */}
          <div ref={cardRef} className="relative -mt-4 origin-top will-change-transform">
            {/* back card */}
            <div className="absolute inset-0 flex origin-top -rotate-[9deg] translate-x-[-26px] translate-y-[14px] flex-col justify-between overflow-hidden rounded-[22px] bg-ink p-[26px_20px] shadow-[0_24px_50px_-18px_rgba(18,18,22,0.45)]">
              <span className="grid size-[34px] place-items-center rounded-xl border-[1.5px] border-white/85 text-base font-bold tracking-[-0.02em] text-white">
                {c.monogram}
              </span>
              <span className="ml-auto text-[34px] font-bold leading-none tracking-[-0.03em] text-white/95 [writing-mode:vertical-rl] [transform:rotate(180deg)]">
                {c.backText}
              </span>
            </div>

            {/* front card */}
            <div className="relative rounded-[22px] border border-ink/[0.07] bg-[#fdfdfc] px-4 pb-[18px] pt-4 shadow-[0_30px_60px_-22px_rgba(18,18,22,0.34),0_2px_6px_rgba(18,18,22,0.05)]">
              <span className="mx-auto mb-3.5 mt-0.5 block h-[13px] w-[88px] rounded-full bg-bg shadow-[inset_0_1px_2px_rgba(18,18,22,0.18)]" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[linear-gradient(180deg,#eceaf6_0%,#e2dff2_100%)]">
                <Image
                  src={c.photo}
                  alt={c.name}
                  width={720}
                  height={900}
                  priority
                  draggable={false}
                  className="size-full object-cover"
                />
              </div>

              <div className="px-1 pt-3.5">
                <h3 className="text-[21px] font-bold leading-tight tracking-[-0.035em]">
                  {c.name}
                </h3>
                <p className="mt-1 text-[12.5px] leading-snug text-muted">
                  {c.role}
                </p>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2.5 border-t border-line px-1 pt-3 text-[10.5px] text-muted">
                <span>{c.dept}</span>
                {c.id ? (
                  <span className="font-medium tabular-nums text-ink">
                    {c.id}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="micro mt-4 text-center text-muted opacity-70 transition-opacity duration-500 group-hover:opacity-0">
        Drag the card
      </p>
    </div>
  );
}