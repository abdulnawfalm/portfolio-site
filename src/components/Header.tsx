"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { site } from "@/components/Site";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Certification", href: "#certification" },
];

export default function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  const lenis = useLenis(({ scroll }) => setStuck(scroll > 24));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const items = [...NAV_ITEMS, { label: "Contact", href: "#contact" }];

  const goToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (lenis) {
      lenis.scrollTo("#contact", { duration: 1.4 });
    } else {
      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-60 border-b transition-colors duration-400 ease-out-soft ${
          stuck
            ? "border-line bg-bg/70 backdrop-blur-[14px] backdrop-saturate-150"
            : "border-transparent"
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1320px] items-center justify-between gap-6 px-[22px] transition-[height] duration-400 ease-out-soft md:px-12 ${
            stuck ? "h-16" : "h-[76px]"
          }`}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-[9px] text-[15px] font-bold tracking-[-0.025em]"
          >
            <span className="size-1.5 rounded-full bg-live shadow-[0_0_0_3px_rgba(53,194,106,0.16)]" />
            {site.name}
          </Link>

          <nav className="hidden items-center gap-[34px] md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative py-1 text-sm font-medium text-muted transition-colors duration-300 hover:text-ink"
              >
                {item.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-400 ease-out-soft group-hover:origin-left group-hover:scale-x-100" />
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={goToContact}
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-[18px] py-2.5 text-[13.5px] font-medium text-bg transition-opacity duration-300 hover:opacity-80"
            >
              Get in touch
              <span className="transition-transform duration-300 ease-out-soft group-hover:translate-x-[3px]">
                →
              </span>
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 flex size-10 flex-col justify-center gap-[5px] px-2 md:hidden"
          >
            <span
              className={`block h-[1.25px] w-full bg-ink transition-transform duration-[450ms] ease-out-soft ${
                open ? "translate-y-[3.1px] rotate-[7deg]" : ""
              }`}
            />
            <span
              className={`block h-[1.25px] w-full bg-ink transition-transform duration-[450ms] ease-out-soft ${
                open ? "-translate-y-[3.1px] -rotate-[7deg]" : ""
              }`}
            />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-55 flex flex-col justify-between bg-bg px-[22px] pb-9 pt-[108px] transition-all duration-500 ease-out-soft md:hidden ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav>
          {items.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={item.href === "#contact" ? goToContact : () => setOpen(false)}
              className={`flex items-baseline justify-between border-b border-line py-[18px] text-[26px] font-medium tracking-[-0.03em] ${
                i === 0 ? "border-t" : ""
              }`}
            >
              {item.label}
              <span className="text-xs font-normal tracking-normal text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
            </Link>
          ))}
        </nav>
        <div className="grid gap-[5px] text-[13px] text-muted">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>
            {site.location} ·{" "}
            {site.available ? "Available for projects" : "Booked"}
          </span>
        </div>
      </div>
    </>
  );
}