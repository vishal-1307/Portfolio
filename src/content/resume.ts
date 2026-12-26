import { diamondJewellers, hungriees, kryptonite } from "@/content/projects";
import { site } from "@/content/site";

export const resumeSummary =
  `Full-stack and applied AI developer focused on payment integrations, REST APIs and retrieval-augmented AI. ${site.availability}`;

export const resumeExperience = [
  {
    name: diamondJewellers.name,
    role: diamondJewellers.role,
    dates: "Mar 2026 – Jun 2026",
    href: `/work/${diamondJewellers.slug}`,
    points: [
      "Built an Astro and React jewellery catalogue with product enquiries and a gold and silver rate integration.",
      "Developed a FastAPI retrieval-augmented assistant using PostgreSQL, pgvector, and Gemini for product and policy questions.",
    ],
  },
  {
    name: hungriees.name,
    role: hungriees.role,
    dates: "Feb 2026 – May 2026",
    href: `/work/${hungriees.slug}`,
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
    href: `${site.url}/work/jaynagar-milan-utsav`,
    description:
      "Built digital booking, payment, and downloadable ticket flows for an event website.",
  },
] as const;
