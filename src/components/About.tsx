"use client";

import { useEffect, useRef } from "react";
import { about } from "@/components/Site";

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const rows = Array.from(root.querySelectorAll<HTMLElement>(".ab-row"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <section id="about" className="about" ref={rootRef}>
      <div className="mx-auto w-full max-w-[1320px] px-[22px] md:px-12">
        <div className="ab-row">
          <span className="ab-label micro">
            <i />
            About
          </span>

          <div>
            <p className="ab-statement ab-rise" style={d(0)}>
              I&apos;m {about.name}, a UI/UX and Graphic Designer with{" "}
              <b style={d(500)}>
                2 years of experience designing digital products
              </b>{" "}
              for web and mobile applications, creating intuitive, user-centered
              interfaces that balance usability with visual appeal.
            </p>

            <p className="ab-statement ab-rise" style={d(120)}>
              My expertise includes{" "}
              <b style={d(750)}>
                UI design, UX design, wireframing, prototyping, and
                high-fidelity design
              </b>
              , with proficiency in <b style={d(950)}>Figma and Figma AI</b>. I
              focus on delivering high-quality projects on time without
              compromising quality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
