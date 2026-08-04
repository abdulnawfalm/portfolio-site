"use client";

import { useEffect, useRef, useState } from "react";
import {
  Palette,
  Code2,
  Sparkles,
  Layers,
  Check,
} from "lucide-react";

const DESIGN_SKILLS = [
  "UI Design",
  "UX Research",
  "Wireframing",
  "Design Systems",
  "Prototyping",
  "Figma",
  "Illustrator",
  "InDesign",
];

const DEV_SKILLS = [
  "HTML / CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Git / GitHub",
  "SEO",
  "Hosting / Deployment",
];

const AI_TOOLS = [
  "Claude",
  "ChatGPT",
  "Cursor",
  "Lovable",
  "Figma AI",
  "Stitch AI",
  "Framer AI",
];

const OTHER_SKILLS = [
  "Leadership",
  "Project Handoff",
  "Brand Strategy",
  "Team Collaboration",
  "Time Management",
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

function Panel({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const [ref, visible] = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: visible ? `${index * 100}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------
   DESIGN — swatch-style list, dot pops and slides on hover
   --------------------------------------------------------- */
function DesignCard() {
  return (
    <div className="group h-full rounded-3xl border border-zinc-200 p-6 sm:p-8 hover:border-zinc-900 hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-2.5">
        <div className="grid place-items-center w-9 h-9 rounded-full bg-orange-50 group-hover:bg-orange-100 transition-colors duration-300">
          <Palette className="w-4 h-4 text-orange-500" strokeWidth={1.75} />
        </div>
        <h3 className="text-lg text-zinc-900 font-display">Design</h3>
      </div>

      <ul className="mt-6 flex flex-col gap-3">
        {DESIGN_SKILLS.map((skill) => (
          <li
            key={skill}
            className="group/item flex items-center gap-3 text-sm text-zinc-600"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 group-hover/item:bg-orange-500 group-hover/item:scale-125 transition-all duration-300 shrink-0" />
            <span className="group-hover/item:text-zinc-900 group-hover/item:translate-x-1 transition-all duration-300">
              {skill}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------
   DEVELOPMENT — terminal card, blinking cursor, mono type
   --------------------------------------------------------- */
function DevCard() {
  return (
    <div className="group h-full rounded-3xl border border-zinc-200 p-6 sm:p-8 hover:border-zinc-900 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="flex items-center gap-2.5">
        <div className="grid place-items-center w-9 h-9 rounded-full bg-emerald-50 group-hover:bg-emerald-100 transition-colors duration-300">
          <Code2 className="w-4 h-4 text-emerald-600" strokeWidth={1.75} />
        </div>
        <h3 className="text-lg text-zinc-900 font-display">Development</h3>
      </div>

      <div className="mt-6 rounded-xl bg-zinc-900 p-4 sm:p-5 font-mono text-[13px] leading-relaxed flex-1">
        <div className="flex gap-1.5 mb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        </div>
        {DEV_SKILLS.map((skill) => (
          <div key={skill} className="text-zinc-400">
            <span className="text-emerald-400">&gt;</span> {skill}
          </div>
        ))}
        <span className="inline-block w-2 h-3.5 bg-emerald-400 align-middle animate-pulse ml-4" />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   AI TOOLS — chip cloud, glow + lift on hover
   --------------------------------------------------------- */
function AICard() {
  return (
    <div className="group h-full rounded-3xl border border-zinc-200 p-6 sm:p-8 hover:border-zinc-900 hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-2.5">
        <div className="grid place-items-center w-9 h-9 rounded-full bg-violet-50 group-hover:bg-violet-100 transition-colors duration-300">
          <Sparkles className="w-4 h-4 text-violet-600" strokeWidth={1.75} />
        </div>
        <h3 className="text-lg text-zinc-900 font-display">AI Tools</h3>
      </div>

      <div className="mt-6 flex flex-wrap gap-2.5">
        {AI_TOOLS.map((tool) => (
          <span
            key={tool}
            className="text-sm px-3.5 py-1.5 rounded-full border border-zinc-200 text-zinc-600 hover:border-violet-400 hover:text-violet-700 hover:shadow-[0_0_0_4px_rgba(139,92,246,0.08)] hover:-translate-y-0.5 transition-all duration-300 cursor-default"
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   OTHER — simple checklist
   --------------------------------------------------------- */
function OtherCard() {
  return (
    <div className="group h-full rounded-3xl border border-zinc-200 p-6 sm:p-8 hover:border-zinc-900 hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-2.5">
        <div className="grid place-items-center w-9 h-9 rounded-full bg-zinc-100 group-hover:bg-zinc-200 transition-colors duration-300">
          <Layers className="w-4 h-4 text-zinc-600" strokeWidth={1.75} />
        </div>
        <h3 className="text-lg text-zinc-900 font-display">Other</h3>
      </div>

      <ul className="mt-6 flex flex-col gap-3">
        {OTHER_SKILLS.map((skill) => (
          <li
            key={skill}
            className="group/item flex items-center gap-3 text-sm text-zinc-600"
          >
            <span className="grid place-items-center w-4 h-4 rounded-full border border-zinc-300 group-hover/item:border-zinc-900 group-hover/item:bg-zinc-900 transition-colors duration-300 shrink-0">
              <Check className="w-2.5 h-2.5 text-white opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" strokeWidth={2.5} />
            </span>
            <span className="group-hover/item:text-zinc-900 transition-colors duration-300">
              {skill}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SkillsSection() {
  const [headRef, headVisible] = useReveal<HTMLDivElement>();

  return (
    <section id="skills" className="bg-white px-6 sm:px-10 py-20 sm:py-28">
      <div
        ref={headRef}
        className={`max-w-3xl mx-auto mb-14 sm:mb-20 transition-all duration-700 ease-out motion-reduce:transition-none ${
          headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <span className="text-[11px] tracking-[0.25em] text-emerald-600 font-mono">
          SKILLS
        </span>
        <h2 className="mt-4 text-3xl sm:text-5xl text-zinc-900 leading-[1.1] font-display max-w-xl">
          Where Design
          <br />
          Meets Technology.
        </h2>
        <p className="mt-5 text-zinc-500 text-sm sm:text-base max-w-lg">
          Creating seamless user experiences with UI/UX design, frontend development, visual design, and AI-driven workflows.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Panel index={0}>
          <DesignCard />
        </Panel>
        <Panel index={1}>
          <DevCard />
        </Panel>
        <Panel index={2}>
          <AICard />
        </Panel>
        <Panel index={3}>
          <OtherCard />
        </Panel>
      </div>
    </section>
  );
}