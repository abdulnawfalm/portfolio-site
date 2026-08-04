import Link from "next/link";
import { site } from "@/components/Site";
import IdBadge from "@/components/Idbadge";

export default function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col">
      <span aria-hidden className="pointer-events-none absolute inset-0">
        <i className="absolute inset-y-0 left-[22px] w-px bg-line-soft md:left-12" />
        <i className="absolute inset-y-0 right-[22px] w-px bg-line-soft md:right-12" />
      </span>

      <div className="mx-auto grid w-full max-w-[1320px] flex-1 items-center gap-2 px-[22px] pb-12 pt-32 md:px-12 lg:grid-cols-[minmax(0,1.1fr)_auto] lg:gap-14 lg:pt-24">
        <div>
          <span
            className="up micro inline-flex items-center gap-[9px] rounded-full border border-line bg-white/50 py-[7px] pl-[11px] pr-3.5 text-muted"
            style={{ animationDelay: "0.06s" }}
          >
            <span className="size-[5px] rounded-full bg-live" />
            {site.available ? "Available for New Opportunities" : "Currently booked"}
          </span>

          <h1 className="mt-6 max-w-[13ch] text-[clamp(2.4rem,5.6vw,4.7rem)] font-medium leading-[1.02] tracking-[-0.042em]">
            <span className="up block" style={{ animationDelay: "0.16s" }}>
              UI/UX &amp; <span className="font-bold">Graphic Designer</span>
            </span>
            <span
              className="up block bg-[linear-gradient(96deg,#16161c_0%,#3a3a8c_22%,#6b4bd8_45%,#b85ea0_68%,#e08a5c_100%)] bg-[length:160%_100%] bg-clip-text pb-[0.06em] text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] animate-[sweep_14s_cubic-bezier(0.22,0.61,0.36,1)_infinite_alternate]"
              style={{ animationDelay: "0.26s" }}
            >
              AI Developer
            </span>
          </h1>

          <p
            className="up mt-6 max-w-[46ch] text-[clamp(0.98rem,1.4vw,1.1rem)] leading-[1.62] text-muted"
            style={{ animationDelay: "0.36s" }}
          >
            I specialize in UI/UX design, branding, frontend development, and AI-powered solutions{" "}
            <b className="font-medium text-ink">
              transforming ideas into seamless digital experiences from strategy to launch.
            </b>
          </p>

          <div
            className="up mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5"
            style={{ animationDelay: "0.46s" }}
          >
            <Link
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg transition-opacity duration-300 hover:opacity-80"
            >
              See selected work
              <span className="transition-transform duration-300 ease-out-soft group-hover:translate-x-[3px]">
                →
              </span>
            </Link>
            <Link
              href="#about"
              className="group inline-flex items-center gap-[7px] text-sm font-medium text-muted transition-colors duration-300 hover:text-ink"
            >
              More about me
              <span className="transition-transform duration-300 ease-out-soft group-hover:translate-x-[3px]">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="drop flex justify-center pt-10 lg:-mt-6 lg:justify-end lg:self-start lg:pt-0">
          <IdBadge />
        </div>
      </div>

      <dl
        className="up mx-auto grid w-full max-w-[1320px] grid-cols-2 border-t border-line px-[22px] pb-7 md:grid-cols-4 md:px-12"
        style={{ animationDelay: "0.56s" }}
      >
        {site.meta.map((row) => (
          <div key={row.k} className="grid content-start gap-1.5 pr-5 pt-5">
            <dt className="micro text-muted">{row.k}</dt>
            <dd className="text-[14.5px] font-medium">{row.v}</dd>
          </div>
        ))}
        <div className="grid content-start gap-1.5 pr-5 pt-5">
          <dt className="micro text-muted">Contact</dt>
          <dd className="text-[14.5px] font-medium">
            <a
              href={`mailto:${site.email}`}
              className="border-b border-line transition-colors hover:border-ink"
            >
              {site.email}
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}