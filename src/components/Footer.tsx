"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { FaLinkedin, FaGithub, FaBehance} from "react-icons/fa6";

const EMAIL = "abdulnawfal11011@gmail.com";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdulnawfal", icon: FaLinkedin },
  { label: "GitHub", href: "https://github.com/abdulnawfalm", icon: FaGithub },
  { label: "Behance", href: "https://www.behance.net/AbdulNawfal", icon: FaBehance },

];

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Certification", href: "#certification" },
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

export default function Footer() {
  const [ref, visible] = useReveal<HTMLDivElement>();
  const lenis = useLenis();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="bg-white border-t border-zinc-200 px-6 sm:px-10 pt-20 sm:pt-28 pb-8"
    >
      <div
        ref={ref}
        className={`max-w-4xl mx-auto transition-all duration-700 ease-out motion-reduce:transition-none ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* availability */}
        <div className="flex items-center gap-2 mb-8">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
          </span>
          <span className="text-[11px] tracking-[0.15em] uppercase text-zinc-400 font-mono">
            Available for work
          </span>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-14 sm:pb-20 border-b border-zinc-200">
          <div>
            <span className="text-[11px] tracking-[0.25em] text-emerald-600 font-mono">
              GET IN TOUCH
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl text-zinc-900 leading-[1.05] font-display max-w-lg">
              Designed to Impress. Built to Perform.
              <br />
              Start a Project
            </h1>
          </div>

          <a
            href={`mailto:${EMAIL}`}
            className="group inline-flex items-center gap-2 text-zinc-900 text-lg sm:text-xl font-display shrink-0 w-fit"
          >
            <span className="relative">
              {EMAIL}
              <span className="absolute left-0 -bottom-1 w-full h-px bg-zinc-900 scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left transition-transform duration-400 ease-out" />
            </span>
            <ArrowUpRight
              className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.75}
            />
          </a>
        </div>

        {/* nav + socials */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 py-10 border-b border-zinc-200">
          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid place-items-center w-10 h-10 rounded-full border border-zinc-200 text-zinc-500 hover:border-zinc-900 hover:text-zinc-900 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs text-zinc-400">
            © {year} Abdul Nawfal. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-900 transition-colors duration-300"
          >
            Back to top
            <span className="grid place-items-center w-7 h-7 rounded-full border border-zinc-200 group-hover:border-zinc-900 group-hover:-translate-y-0.5 transition-all duration-300">
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.75} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}