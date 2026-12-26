type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  dates?: string;
  summary: string;
  role: string;
  status: string;
  context: string;
  contributions: readonly string[];
  tools: readonly string[];
  image?: ProjectImage;
  evidenceImage?: ProjectImage;
  decisions: { title: string; detail: string };
  verification: string;
  links: readonly ProjectLink[];
};

type ProjectImage = { src: string; alt: string; width: number; height: number };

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
    "Built the website for Team Kryptonite, including the interface that presents each step and its explanation.",
    "The browser interface lets learners enter an example, inspect the resulting transformations and step backward or forward. They can also use playback to review a sequence.",
  ],
  decisions: {
    title: "One player for different methods",
    detail: "The project separates method logic from the interface. Each method returns a sequence of steps, so the same player can present different ciphers, hashing and encoding examples. The educational walkthrough is distinct from a production cryptography library.",
  },
  verification: "I checked the method picker and step-by-step interface in the public demo. All 93 automated checks passed in a local run of the public repository at commit 67a16ab. The suite covers method outputs against published examples, player controls and offline behavior.",
  tools: ["JavaScript", "HTML", "CSS"],
  image: {
    src: "/projects/kryptonite.webp",
    alt: "Kryptonite project artwork: See how ciphers work, one step at a time.",
    width: 1200,
    height: 630,
  },
  evidenceImage: {
    src: "/projects/kryptonite-interface.webp",
    alt: "Kryptonite’s Caesar demo with message and shift controls, output and a step-by-step letter visualization.",
    width: 1200, height: 760,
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
  dates: "Feb 2026 – May 2026",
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
  decisions: {
    title: "Treat payment confirmation as a server decision",
    detail: "The Expo app handles menu, cart and pickup interactions. FastAPI handles the order flow with PostgreSQL behind it. The payment integration verifies signed Razorpay notifications before updating payment status and processes repeated notifications idempotently so a retry does not fulfil an order twice.",
  },
  verification: "The public menu lets visitors browse and asks them to sign in to order. The payment work is part of the completed build. Current checkout availability, fulfilment and transaction volumes were not verified.",
  tools: ["React Native", "Expo", "FastAPI", "PostgreSQL", "Razorpay"],
  image: {
    src: "/projects/hungriees.webp",
    alt: "Hungriees homepage with menu browsing and pre-order options.",
    width: 1600,
    height: 1000,
  },
  evidenceImage: {
    src: "/projects/hungriees-menu.webp",
    alt: "Public Hungriees menu with cuisine filters and a prompt to sign in before ordering.",
    width: 1200, height: 760,
  },
  links: [{ label: "Visit public site", href: "https://hungriees.app/" }],
};

export const diamondJewellers: Project = {
  slug: "diamond-jewellers",
  name: "Diamond Jewellers",
  category: "Freelance project · Catalogue and applied AI",
  dates: "Mar 2026 – Jun 2026",
  summary: "A jewellery catalogue with product enquiries and a metal-rate integration. I also developed a retrieval-augmented assistant for product and policy questions.",
  role: "Freelance developer",
  status: "Public catalogue · AI assistant developed",
  context:
    "The family jewellery business needed an online catalogue that customers could browse and a way to show current gold and silver rates.",
  contributions: [
    "Built the Astro catalogue and its product detail pages. An enquiry opens WhatsApp with the relevant design in the draft.",
    "Developed a FastAPI backend for a retrieval-augmented assistant that looks up product and policy information.",
    "Used pgvector to retrieve relevant store information and Gemini to generate an answer from it.",
  ],
  decisions: {
    title: "Separate the public catalogue from the assistant",
    detail: "Visitors can browse and enquire on the catalogue independently of the AI service. For assistant requests, the FastAPI backend retrieves relevant product or policy context from PostgreSQL with pgvector, then passes that context to Gemini. Rate updates are a separate integration.",
  },
  verification: "I checked a public product page, its WhatsApp enquiry link and the published rates file. The file included a dated indicative snapshot. The source documents live updates and the assistant as optional integrations. Continuous rate updates and a working production assistant were not verified.",
  tools: ["Astro", "React", "FastAPI", "PostgreSQL", "pgvector", "Gemini API"],
  image: {
    src: "/projects/diamond-jewellers.webp",
    alt: "Diamond Jewellers catalogue homepage and featured collection preview.",
    width: 1600,
    height: 1000,
  },
  evidenceImage: {
    src: "/projects/diamond-product.webp",
    alt: "Diamond Jewellers product detail with a necklace photo, metal purity and a WhatsApp enquiry action.",
    width: 1200, height: 760,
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
  decisions: {
    title: "Support ready-made pieces and commissions",
    detail: "The catalogue separates paintings from clothing and bags. Product pages guide visitors toward an enquiry about a specific piece. The commission form collects design and timing details so the studio can discuss scope and quote before work starts.",
  },
  verification: "The public catalogue, painting detail links and commission page returned successfully. The site takes enquiries. A commission request does not place an order.",
  tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  image: {
    src: "/projects/dkom-catalogue.webp",
    alt: "DKOM’s homepage showing a hand-painted kurti beside a framed Mithila painting.",
    width: 1600,
    height: 1000,
  },
  evidenceImage: {
    src: "/projects/dkom-commission.webp",
    alt: "DKOM commission page with fields for the design idea, size, quantity and timing.",
    width: 1200, height: 760,
  },
  links: [{ label: "Visit catalogue", href: "https://www.dkom.store/" }],
};

export const jaynagar: Project = {
  slug: "jaynagar-milan-utsav",
  name: "Jaynagar Milan Utsav",
  category: "Event ticketing project",
  role: "Developer",
  status: "Public source · No live event checkout linked",
  summary: "An event registration and ticketing build with reservation windows, payment verification and downloadable passes.",
  context: "The booking flow had to manage limited promotional availability while attendees completed payment with an external provider.",
  contributions: [
    "Built registration, Razorpay payment verification and a downloadable pass flow.",
    "Reserved promotional availability for 20 minutes. Retries keep the original allocation and deadline.",
  ],
  decisions: {
    title: "Treat late payments and valid tickets separately",
    detail: "The database coordinates reservations and release. Payment confirmation checks the saved order amount, and a promotional payment arriving after expiry goes to organizer review. This avoids issuing a pass for a slot that may already have been released.",
  },
  verification: "The public source documents the reservation rules and includes tests for retries, payment verification and expiration. The repository’s listed deployment returned 404. No attendance or transaction totals are claimed.",
  tools: ["JavaScript", "PostgreSQL", "Razorpay", "Vercel"],
  links: [{ label: "View source and tests", href: "https://github.com/vishal-1307/dandiyaa" }],
};

export const timetable: Project = {
  slug: "college-timetable-generator",
  name: "College Timetable Generator",
  category: "Scheduling project",
  role: "Developer",
  status: "Public source",
  summary: "A timetable generator that uses OR-Tools CP-SAT to schedule classes around faculty, rooms and lab constraints.",
  context: "College timetables need to accommodate shared rooms and instructors while keeping constraints for lectures and labs.",
  contributions: [
    "Worked on a Python solver, FastAPI backend and Next.js frontend for importing data and generating timetable drafts.",
    "Modelled clashes and lab blocks as constraints. Kept scheduling separate from the optional assistant.",
  ],
  decisions: {
    title: "Keep hard constraints separate from preferences",
    detail: "CP-SAT checks feasibility on hard rules such as overlapping room or faculty assignments. The solver can evaluate softer scheduling preferences without weakening those rules. Generated schedules can be reviewed as drafts before publication.",
  },
  verification: "The public repository includes an example workbook, a constraint checker and tests for hard rules. No benchmark or universal conflict-free result is reported here.",
  tools: ["Python", "OR-Tools CP-SAT", "FastAPI", "Next.js"],
  links: [{ label: "View source and tests", href: "https://github.com/vishal-1307/c-t-generator" }],
};

export const projects = [kryptonite, hungriees, diamondJewellers, dkom, jaynagar, timetable];

export const additionalWork = [
  {
    name: "The Cinevows",
    status: "Client review build",
    description: "Worked on an Astro review build with film galleries and a WhatsApp enquiry planner. The studio’s current website is a separate public reference.",
    link: { label: "Studio website", href: "https://thecinevows.com/" },
  },
  {
    name: "Jaynagar Milan Utsav",
    status: "Event ticketing build",
    description: "Built an event registration and ticketing workflow with payments and downloadable passes.",
    link: { label: "Case study", href: "/work/jaynagar-milan-utsav" },
  },
  {
    name: "College Timetable Generator",
    status: "Scheduling project",
    description: timetable.summary,
    link: { label: "Case study", href: "/work/college-timetable-generator" },
  },
] as const;
