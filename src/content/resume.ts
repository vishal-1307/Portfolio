import { diamondJewellers, hungriees, kryptonite } from "@/content/projects";

export const resumeSummary =
  "Full-stack and applied AI developer and BCA Cybersecurity student. I build web and mobile products with experience in payment integrations, REST APIs, and retrieval-augmented applications. Open to internships and freelance web development.";

export const resumeExperience = [
  {
    name: diamondJewellers.name,
    role: diamondJewellers.role,
    dates: "Mar 2026 – Jun 2026",
    href: "https://diamond-jewellers.vercel.app/",
    points: [
      "Built a customer-facing Astro and React jewellery catalogue and integrated daily gold and silver rate updates.",
      "Developed a FastAPI retrieval-augmented assistant using PostgreSQL, pgvector, and Gemini for product and policy questions.",
    ],
  },
  {
    name: hungriees.name,
    role: hungriees.role,
    dates: "Feb 2026 – May 2026",
    href: "https://hungriees.app/",
    points: [
      "Built a campus pre-ordering app with a React Native/Expo client, FastAPI backend, and PostgreSQL.",
      "Integrated Razorpay payments with signed webhooks and idempotent order processing to handle retries.",
    ],
  },
] as const;

export const resumeProjects = [
  {
    name: kryptonite.name,
    role: kryptonite.role,
    href: "https://team-kryptonite.vercel.app/",
    description:
      "Built the website for a public, browser-based learning tool that visualizes cryptographic concepts step by step.",
  },
  {
    name: "Jaynagar Milan Utsav",
    role: "Event ticketing project",
    href: "https://github.com/vishal-1307/dandiyaa",
    description:
      "Built digital booking, payment, and downloadable ticket flows for an event website.",
  },
] as const;
