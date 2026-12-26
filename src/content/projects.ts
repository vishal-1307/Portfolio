type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  role: string;
  status: string;
  context: string;
  contributions: readonly string[];
  tools: readonly string[];
  image: { src: string; alt: string; width: number; height: number };
  links: readonly ProjectLink[];
};

export const kryptonite: Project = {
  slug: "kryptonite",
  name: "Kryptonite",
  category: "Team project · Cryptography education",
  summary: "A browser-based visualizer that makes cryptography easier to follow, one step at a time.",
  role: "Website developer, Team Kryptonite",
  status: "Public demo",
  context:
    "Cryptography can be difficult to learn from a final output and a textbook formula. Team Kryptonite built a classroom tool that lets learners follow each transformation using their own sample input.",
  contributions: [
    "Built the project website for Team Kryptonite.",
    "The site brings interactive walkthroughs for classical ciphers, modern encryption, hashing, and encoding together in one browser-based interface.",
    "Learners can work through examples at their own pace, with visual steps and plain-language explanations.",
  ],
  tools: ["JavaScript", "HTML", "CSS"],
  image: {
    src: "/projects/kryptonite.webp",
    alt: "Kryptonite project artwork: See how ciphers work, one step at a time.",
    width: 1200,
    height: 630,
  },
  links: [
    { label: "Open live demo", href: "https://team-kryptonite.vercel.app/" },
    { label: "View source", href: "https://github.com/vishal-1307/kryptonite" },
  ],
};

export const hungriees: Project = {
  slug: "hungriees",
  name: "Hungriees",
  category: "Independent project · Campus ordering",
  summary: "A campus food pre-ordering platform with a checkout flow built around Razorpay payments.",
  role: "Founder & developer",
  status: "Public site and completed ordering build",
  context:
    "Long food-court queues at LPU gave students a reason to order ahead. I built a campus ordering flow that takes users from browsing menus to arranging pickup.",
  contributions: [
    "Built the student ordering flow, from menu browsing and cart through payment confirmation and fulfillment.",
    "Integrated Razorpay and verified incoming payment webhooks.",
    "Added idempotency so repeated payment notifications do not process the same order twice.",
  ],
  tools: ["React Native", "Expo", "FastAPI", "PostgreSQL", "Razorpay"],
  image: {
    src: "/projects/hungriees.webp",
    alt: "Hungriees homepage with menu browsing and pre-order options.",
    width: 1600,
    height: 1000,
  },
  links: [{ label: "Visit public site", href: "https://hungriees.app/" }],
};

export const diamondJewellers: Project = {
  slug: "diamond-jewellers",
  name: "Diamond Jewellers",
  category: "Freelance project · Catalogue and applied AI",
  summary: "A jewellery catalogue with daily metal pricing, plus an AI assistant developed for product and policy questions.",
  role: "Freelance developer",
  status: "Public catalogue · AI assistant developed",
  context:
    "The family jewellery business needed an online catalogue that customers could browse and a way to show current gold and silver rates.",
  contributions: [
    "Built the public catalogue and integrated gold and silver rate updates.",
    "Developed a FastAPI backend for a retrieval-augmented assistant that looks up product and policy information.",
    "Used pgvector to retrieve relevant store information and Gemini to generate an answer from it.",
  ],
  tools: ["Astro", "React", "FastAPI", "PostgreSQL", "pgvector", "Gemini API"],
  image: {
    src: "/projects/diamond-jewellers.webp",
    alt: "Diamond Jewellers catalogue homepage and featured collection preview.",
    width: 1600,
    height: 1000,
  },
  links: [
    { label: "Visit public catalogue", href: "https://diamond-jewellers.vercel.app/" },
    { label: "View source", href: "https://github.com/vishal-1307/diamond-jewellers" },
  ],
};

export const dkom: Project = {
  slug: "dkom",
  name: "DKOM",
  category: "Web development · Mithila art",
  summary: "A catalogue of hand-painted work from Madhubani. Visitors can browse paintings, clothing and bags, then enquire about a piece.",
  role: "Web developer",
  status: "Live catalogue · Enquiries only",
  context:
    "A customer looking for a painting and someone commissioning a hand-painted kurti have different questions. The site needs to show the detail of the work and make it easy to contact the studio.",
  contributions: [
    "Worked on the catalogue in Next.js and TypeScript, separating paintings from clothing and bags.",
    "Added paths from the collections to product enquiries and custom commissions.",
    "Linked the catalogue to the artist’s story and a guide to the painting process.",
  ],
  tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  image: {
    src: "/projects/dkom-catalogue.jpg",
    alt: "DKOM’s homepage showing a hand-painted kurti beside a framed Mithila painting.",
    width: 1600,
    height: 1000,
  },
  links: [{ label: "Visit catalogue", href: "https://www.dkom.store/" }],
};

export const projects = [kryptonite, hungriees, diamondJewellers, dkom];

export const additionalWork = [
  {
    name: "The Cinevows",
    status: "Client website",
    description: "Worked on an Astro wedding photography site with film galleries, enquiry flows, and a WhatsApp planner.",
    link: { label: "Public site", href: "https://the-cinevows-wedding-stories.vishal1307.chatgpt.site/" },
  },
  {
    name: "Jaynagar Milan Utsav",
    status: "Event ticketing build",
    description: "Built an event registration and ticketing workflow with payments and downloadable passes.",
    link: { label: "Source", href: "https://github.com/vishal-1307/dandiyaa" },
  },
  {
    name: "College Timetable Generator",
    status: "Prototype",
    description: "Built a scheduling prototype that models room, faculty, and class constraints.",
    link: { label: "Source", href: "https://github.com/vishal-1307/c-t-generator" },
  },
] as const;
