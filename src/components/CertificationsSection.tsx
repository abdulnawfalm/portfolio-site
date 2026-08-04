"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, ArrowUpRight, CalendarDays } from "lucide-react";

const CERTIFICATION = {
  title: "User Experience Design",
  issuer: "Accenture",
  date: "2024",
  credentialUrl:
    "https://drive.google.com/file/d/15_k5ExndYLiNtsHyQYqCuCGx5UinDyof/view?usp=drive_link",
  skills: ["UX Design", "Wireframing", "Information Architecture"],
  image: "/certificate.png",
};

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

export default function CertificationSection() {
  const [headRef, headVisible] = useReveal<HTMLDivElement>();
  const [cardRef, cardVisible] = useReveal<HTMLDivElement>();

  return (
    <section id="certification" className="bg-white px-6 sm:px-10 py-20 sm:py-28">
      <div
        ref={headRef}
        className={`max-w-3xl mx-auto mb-12 sm:mb-16 transition-all duration-700 ease-out motion-reduce:transition-none ${
          headVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <span className="text-[11px] tracking-[0.25em] text-emerald-600 font-mono">
          CERTIFICATION
        </span>
        <h2 className="mt-4 text-3xl sm:text-5xl text-zinc-900 leading-[1.1] font-display max-w-xl">
          Certified
          <br />
          Continuously Learning.
        </h2>
      </div>

      <div
        ref={cardRef}
        className={`max-w-4xl mx-auto transition-all duration-700 ease-out motion-reduce:transition-none ${
          cardVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] rounded-3xl border border-zinc-200 overflow-hidden">
          {/* certificate visual */}
          <div className="relative bg-zinc-50 p-6 sm:p-10 flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-[4/3] rounded-xl overflow-hidden border border-zinc-200 shadow-[0_20px_50px_-20px_rgba(18,18,22,0.18)] bg-white">
              <Image
                src={CERTIFICATION.image}
                alt={`${CERTIFICATION.title} certificate`}
                width={800}
                height={600}
                className="w-full h-full object-cover"
                priority
              />
            </div>

            <div className="absolute top-4 right-4 sm:top-8 sm:right-8 flex items-center gap-1.5 bg-white border border-zinc-200 rounded-full pl-2 pr-3 py-1.5 shadow-sm">
              <BadgeCheck className="w-4 h-4 text-emerald-600" strokeWidth={1.75} />
              <span className="text-[11px] font-mono tracking-wide text-zinc-600">
                Verified
              </span>
            </div>
          </div>

          {/* certificate details */}
          <div className="p-6 sm:p-10 flex flex-col justify-center">
            <p className="text-[11px] tracking-[0.15em] uppercase text-zinc-400 font-mono">
              Issued by
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl text-zinc-900 font-display leading-snug">
              {CERTIFICATION.issuer}
            </h3>

            <p className="mt-4 text-zinc-600 text-sm sm:text-base leading-relaxed">
              {CERTIFICATION.title}
            </p>

            <div className="mt-6 flex items-center gap-2.5 text-sm text-zinc-500">
              <CalendarDays className="w-4 h-4 text-zinc-400" strokeWidth={1.75} />
              <span>Issued {CERTIFICATION.date}</span>
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {CERTIFICATION.skills.map((s) => (
                <span
                  key={s}
                  className="text-[11px] px-2.5 py-1 rounded-full border border-zinc-200 text-zinc-500 font-mono"
                >
                  {s}
                </span>
              ))}
            </div>

            <a
              href={CERTIFICATION.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 mt-8 rounded-full bg-zinc-900 pl-5 pr-4 py-3 text-sm text-white w-fit hover:bg-zinc-800 transition-colors duration-300"
            >
              View Credential
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}