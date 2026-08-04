"use client";

import { useEffect, useRef, useState } from "react";
import { Download, ChevronDown } from "lucide-react";

interface Role {
  period: string;
  title: string;
  company: string;
  copy: string;
  tags: string[];
  current?: boolean;
}

const ROLES: Role[] = [
  {
    period: "July 2025 — July 2026",
    title: "UI/UX Designer & Graphic Designer",
    company: "Your Office Partners | Dubai, UAE (Remote)",
    copy: "From wireframes and design systems to responsive interfaces, I build digital experiences that are intuitive, scalable, and user-focused.",
    tags: ["Product Design", "AI Development", "UI/UX", "Graphic Design, Figma, SEO"],
    current: true,
  },
  {
    period: "February 2024 — January 2025",
    title: "UI Designer",
    company: "NGEN LABS | Chennai, Adyar (Remote)",
    copy: "Owned the design process for web and mobile products research, wireframes, visual design, and handoff to engineering.",
    tags: ["Figma", "Design Systems", "Prototyping"],
  },
  {
    period: "2023 April — December 2023",
    title: "UI/UX Designer, Graphic Designer, Web Designer",
    company: "Freelance | India (Remote)",
    copy: "Designed brand identities, marketing assets, and visual systems across print and digital for a range of clients.",
    tags: ["Branding", "Visual Design"],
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
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible] as const;
}

function RoleRow({
  role,
  index,
  open,
  onToggle,
  delay,
}: {
  role: Role;
  index: number;
  open: boolean;
  onToggle: () => void;
  delay: number;
}) {
  const [ref, visible] = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`border-b border-zinc-200 first:border-t transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 sm:gap-8 py-6 sm:py-7 text-left group"
      >
        <span
          className={`hidden sm:block text-2xl font-display tabular-nums transition-colors duration-300 ${
            open ? "text-zinc-900" : "text-zinc-200 group-hover:text-zinc-300"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            {role.current && (
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
            )}
            <h3
              className={`text-lg sm:text-2xl font-display truncate transition-colors duration-300 ${
                open ? "text-zinc-900" : "text-zinc-500 group-hover:text-zinc-900"
              }`}
            >
              {role.title}
            </h3>
          </div>
          <p className="mt-1 text-sm text-zinc-400 font-mono">
            {role.company}
          </p>
        </div>

        <span className="hidden sm:block text-xs text-zinc-400 font-mono shrink-0">
          {role.period}
        </span>

        <ChevronDown
          className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-400 ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={1.75}
        />
      </button>

      {/* height animates via grid-template-rows — no JS measuring needed */}
      <div
        className="grid transition-[grid-template-rows] duration-500 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="pb-7 sm:pl-[3.75rem] sm:pr-16">
            <p className="sm:hidden text-xs text-zinc-400 font-mono mb-3">
              {role.period}
            </p>
            <p className="text-zinc-500 text-sm sm:text-base leading-relaxed max-w-lg">
              {role.copy}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {role.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] px-2.5 py-1 rounded-full border border-zinc-200 text-zinc-500 font-mono"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  const [headRef, headVisible] = useReveal<HTMLDivElement>();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="experience" className="bg-white px-6 sm:px-10 py-20 sm:py-28">
      <div
        ref={headRef}
        className={`max-w-3xl mx-auto mb-14 sm:mb-16 transition-all duration-700 ease-out motion-reduce:transition-none ${
          headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <span className="text-[11px] tracking-[0.25em] text-emerald-600 font-mono">
          EXPERIENCE
        </span>

        <div className="mt-5 flex items-start gap-4 sm:gap-6">
          <span className="text-6xl sm:text-8xl leading-none text-zinc-900 font-display">
            2
          </span>
          <div className="pt-1 sm:pt-3">
            <p className="text-xs uppercase tracking-widest text-zinc-400 font-mono">
              Years
            </p>
            <h2 className="mt-1 text-xl sm:text-3xl text-zinc-900 font-display leading-tight">
              Work Experience
              <br className="hidden sm:block" /> Design | Development | Branding
            </h2>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a
            href="/resume.pdf"
            download
            className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 pl-5 pr-4 py-2.5 text-sm text-zinc-900 hover:border-zinc-900 transition-colors duration-300"
          >
            Download Resume
            <span className="grid place-items-center w-6 h-6 rounded-full bg-zinc-100 group-hover:bg-zinc-900 transition-colors duration-300">
              <Download
                className="w-3.5 h-3.5 text-zinc-600 group-hover:text-white transition-colors duration-300"
                strokeWidth={1.75}
              />
            </span>
          </a>
          {/* <p className="text-zinc-500 text-sm max-w-sm">
            Split between visual design and development — enough on both
            sides to design a system and ship it myself.
          </p> */}
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        {ROLES.map((role, i) => (
          <RoleRow
            key={role.title + role.period}
            role={role}
            index={i}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            delay={i * 80}
          />
        ))}
      </div>
    </section>
  );
}