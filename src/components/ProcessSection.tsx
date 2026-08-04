"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { Search, PenTool, Palette, Code2, FlaskConical, Rocket, LucideIcon } from "lucide-react";

type Lane = "design" | "dev";

interface Step {
  tag: string;
  icon: LucideIcon;
  lane: Lane;
  title: string;
  copy: string;
  chips: string[];
}

const STEPS: Step[] = [
  {
    tag: "STEP 01",
    icon: Search,
    lane: "design",
    title: "Discover",
    copy: "Understand the user, the business, and the technical constraints before anything gets designed or built.",
    chips: ["Research", "Requirements"],
  },
  {
    tag: "STEP 02",
    icon: PenTool,
    lane: "design",
    title: "Define",
    copy: "Turn findings into a UX strategy information architecture, flows, and the shape of the product.",
    chips: ["IA", "User Flows"],
  },
  {
    tag: "STEP 03",
    icon: Palette,
    lane: "design",
    title: "Design",
    copy: "Wireframes become a visual system type, color, components tuned to feel considered, not decorated.",
    chips: ["UI Design", "Design System"],
  },
  {
    tag: "STEP 04",
    icon: Code2,
    lane: "dev",
    title: "Develop",
    copy: "Ship the interface in code and wire up the intelligence from Next.js front ends to trained models and APIs.",
    chips: ["Next.js", "AI / ML"],
  },
  {
    tag: "STEP 05",
    icon: FlaskConical,
    lane: "dev",
    title: "Test",
    copy: "QA the interface, evaluate model output, and run it past real users before it earns a place in production.",
    chips: ["QA", "Model Eval"],
  },
  {
    tag: "STEP 06",
    icon: Rocket,
    lane: "dev",
    title: "Launch",
    copy: "Deploy, monitor, and iterate a process that loops back to discovery the moment real usage starts talking.",
    chips: ["Deploy", "Monitor"],
  },
];

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -10% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible] as const;
}

function StepRow({ step, index }: { step: Step; index: number }) {
  const [ref, visible] = useReveal<HTMLDivElement>();
  const Icon = step.icon;
  const isDesign = step.lane === "design";
  const accent = isDesign ? "text-orange-500" : "text-emerald-600";
  const ring = isDesign ? "ring-orange-500/40" : "ring-emerald-600/40";
  const dot = isDesign ? "bg-orange-500" : "bg-emerald-600";

  return (
    <div
      ref={ref}
      className={`relative pl-16 sm:pl-24 pb-14 sm:pb-20 last:pb-0 transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: visible ? `${index * 60}ms` : "0ms" }}
    >
      <div
        className={`absolute left-4 sm:left-8 top-0 -translate-x-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white ring-2 ${ring} flex items-center justify-center transition-transform duration-500 ${
          visible ? "scale-100" : "scale-75"
        }`}
      >
        <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${accent}`} strokeWidth={1.75} />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <span className="text-[11px] tracking-[0.2em] text-zinc-400 font-mono">
            {step.tag}
          </span>
          <span className={`w-1 h-1 rounded-full ${dot}`} />
          <span className="text-[11px] uppercase tracking-widest text-zinc-400">
            {isDesign ? "Design" : "Dev"}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl text-zinc-900 font-display">
          {step.title}
        </h3>

        <p className="text-zinc-500 text-sm sm:text-base leading-relaxed max-w-md">
          {step.copy}
        </p>

        <div className="flex flex-wrap gap-2 mt-1">
          {step.chips.map((c) => (
            <span
              key={c}
              className="text-[11px] px-2.5 py-1 rounded-full border border-zinc-200 text-zinc-500 font-mono"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProcessSection() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [fill, setFill] = useState(0);

  // Drive the rail fill off Lenis's scroll event instead of the native
  // scroll listener, so it stays perfectly in sync with the smooth scroll.
  useLenis(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = rect.height - vh * 0.5;
    const passed = vh * 0.7 - rect.top;
    const pct = Math.min(100, Math.max(0, (passed / total) * 100));
    setFill(pct);
  });

  return (
    <section id="process" className="bg-white px-6 sm:px-10 py-20 sm:py-28">
      <div className="max-w-3xl mx-auto mb-16 sm:mb-24">
        <span className="text-[11px] tracking-[0.25em] text-emerald-600 font-mono">
          MY PROCESS
        </span>
        <h2 className="mt-4 text-3xl sm:text-5xl text-zinc-900 leading-[1.1] font-display">
          Every Great Product
          <br />
           Starts with a Process.
        </h2>
        <p className="mt-5 text-zinc-500 text-sm sm:text-base max-w-lg">
          My approach balances user needs, business goals, and modern technology to deliver products that look great and perform even better.
        </p>
      </div>

      <div ref={wrapRef} className="relative max-w-2xl mx-auto">
        <div className="absolute left-4 sm:left-8 top-2 bottom-2 w-px bg-zinc-200" />
        <div
          className="absolute left-4 sm:left-8 top-2 w-px bg-gradient-to-b from-orange-500 via-zinc-300 to-emerald-600 transition-[height] duration-150 ease-out"
          style={{ height: `${fill}%` }}
        />

        {STEPS.map((step, i) => (
          <StepRow key={step.title} step={step} index={i} />
        ))}
      </div>
    </section>
  );
}