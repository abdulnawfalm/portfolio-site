export const site = {
  name: "Portfolio.",
  email: "abdulnawfal11011@gmail.com",
  location: "Thanjavur, Tamil Nadu, India",
  available: true,
  nav: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Lab", href: "#lab" },
  ],
  meta: [
    { k: "Based", v: "India" },
    { k: "Focus", v: "Product & Brand" },
    { k: "Experience", v: "2 years" },
  ],
  card: {
    name: "Abdul Nawfal",
    role: "UI/UX & Graphic Designer",
    dept: "Design & AI Engineering",
    id: "", // leave empty to hide the ID line on the badge
    monogram: "A",
    backText: "Portfolio",
    photo: "/profile.jpg",
  },
};

export const projects = [
  {
    title: "Dizsign",
    year: "2026",
    blurb:
      "Identity and site for my own design studio. Built the brand system, then shipped it as a Next.js build with GSAP-driven section transitions.",
    tags: ["Brand", "Web", "Motion"],
    image: "/work/dizsign.svg",
    href: "#",
  },
  {
    title: "SILLAGE",
    year: "2025",
    blurb:
      "Luxury fragrance e-commerce. Art direction leaning on negative space and restraint, with a custom Tailwind palette and a slow, deliberate product reveal.",
    tags: ["E-commerce", "Art Direction"],
    image: "/work/sillage.svg",
    href: "#",
  },
  {
    title: "MedBill Pro",
    year: "2025",
    blurb:
      "Medical billing platform handling invoices, patients and practitioners. Designed the component library, then built the React front end against a Prisma API.",
    tags: ["Product UI", "Design System"],
    image: "/work/medbill.svg",
    href: "#",
  },
  {
    title: "CodeMind",
    year: "2026",
    blurb:
      "An agentic SDLC pipeline for a regulated banking environment. Mapped the orchestration model and designed the interface engineers actually work inside.",
    tags: ["AI Product", "Systems Design"],
    image: "/work/codemind.svg",
    href: "#",
  },
];

export const about = {
  name: "Abdul Nawfal",
};

