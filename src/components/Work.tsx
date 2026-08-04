"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

interface Project {
  title: string;
  href: string;
  image: string;
  tags: string[];
  year: string;
  blurb: string;
}

const projects: Project[] = [
{
  title: "Course Dashboard",
  href: "https://learn-free-beta.vercel.app/",
  image: "/work/project-one.jpg",
  tags: ["UI/UX", "React"],
  year: "2026",
  blurb:
    "A modern learning management dashboard designed to help students track courses, monitor progress, and access learning resources through a clean and intuitive interface.",
},
{
  title: "Medical Billing",
  href: "https://medical-billing-delta-fawn.vercel.app/",
  image: "/work/project-two.jpg",
  tags: ["Web App", "React"],
  year: "2026",
  blurb:
    "A responsive medical billing platform focused on simplifying healthcare payment workflows with a structured design system and user-friendly experience.",
},
{
  title: "E-commerce Web App",
  href: "https://nexcart-neon.vercel.app/",
  image: "/work/project-three.jpg",
  tags: ["AI", "Next.js"],
  year: "2026",
  blurb:
    "A modern e-commerce platform featuring intuitive product browsing, secure shopping flows, and a responsive user experience optimized for online retail.",
},
{
  title: "E-commerce Mobile App",
  href: "https://www.figma.com/design/Fyr0xt94PZr93pYrS9eI9x/Untitled?node-id=0-1&t=eHWwKmqmV9rGEKQP-1",
  image: "/work/project-four.jpg",
  tags: ["Mobile", "Prototyping"],
  year: "2026",
  blurb:
    "A mobile shopping experience designed in Figma with streamlined user flows, interactive prototypes, and a focus on seamless product discovery and checkout.",
},
];

export default function Work() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>(".card"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.22, rootMargin: "0px 0px -6% 0px" }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <section id="work" className="work" ref={rootRef}>
      <div className="mx-auto w-full max-w-[1320px] px-[22px] md:px-12">
        <div className="work-head">
          <h2>
            Selected <b>work</b>
          </h2>
          <span className="count micro">
            <i />
            {String(projects.length).padStart(2, "0")} projects
          </span>
        </div>

        <div className="work-grid">
          {projects.map((p, i) => (
            <Link
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`card r${(i % 4) + 1}`}
            >
              <div className="frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.title} loading="lazy" />

                {i % 4 === 2 && (
                  <span className="slices" aria-hidden>
                    {[0, 1, 2, 3, 4].map((n) => (
                      <span
                        key={n}
                        style={{ "--n": n } as React.CSSProperties}
                      />
                    ))}
                  </span>
                )}

                <span className="go" aria-hidden>
                  ↗
                </span>
              </div>

              <div className="card-meta micro">
                <b>{String(i + 1).padStart(2, "0")}</b>
                <i className="sep" />
                <span>{p.tags.join(" · ")}</span>
                <i className="sep" />
                <span>{p.year}</span>
              </div>

              <h3>{p.title}</h3>
              <p>{p.blurb}</p>
            </Link>
          ))}
        </div>

        <div className="work-foot">
          <span className="micro text-muted">More available on request</span>
          <Link href="#contact">
            Start a project <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}