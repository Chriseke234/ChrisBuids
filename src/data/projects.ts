export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  bannerBg: string;
  accentColor: string;
  stats: { label: string; value: string }[];
  challenge: string;
  solution: string;
  result: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: "kavex",
    title: "KAVEX",
    subtitle: "Africa's B2B Export Marketplace",
    category: "Fintech / Marketplace / AI",
    year: "2024",
    description: "Verified Nigerian export marketplace connecting 2,400+ sellers and 15,000+ products across agriculture, textiles, electronics, and industrial sectors with escrow-backed international payments and 24/7 AI trade assistance.",
    tags: ["Fintech", "Marketplace", "AI", "Escrow"],
    bannerBg: "from-[#1E3AFF] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    stats: [
      { label: "Verified Sellers", value: "2,400+" },
      { label: "Export Products", value: "15,000+" },
      { label: "Trade Flow Steps", value: "5-Step Escrow" },
      { label: "AI Response Rate", value: "< 2s" },
    ],
    challenge: "Cross-border trading across African markets faced deep trust bottlenecks: high fraud rates in pre-shipment payments, complex multi-currency conversion, supplier identity spoofing, and tedious manual trade inquiry resolution for overseas buyers.",
    solution: "Built a 5-step escrow-protected trade architecture (Buyer Pays Escrow → Kavex Holds Funds → Supplier Ships → Buyer Confirms → Payout Released). Integrated Flutterwave KYB identity verification and implemented a 24/7 RAG-powered AI sourcing assistant to handle quote requests, custom specifications, and trade compliance queries.",
    result: "Successfully digitized B2B export workflows for 2,400+ suppliers, eliminated buyer trade risk through escrow locks, and reduced seller onboarding time from 3 days to under 15 minutes.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Flutterwave API", "OpenAI / Python RAG", "Vercel"],
    liveUrl: "https://kavex-eight.vercel.app",
    featured: true,
  },
  {
    slug: "routeiq",
    title: "ROUTEIQ",
    subtitle: "Geospatial Fleet Routing Engine for CVRP",
    category: "Logistics / AI / Optimization",
    year: "2024",
    description: "Solving the Capacitated Vehicle Routing Problem (CVRP) tuned for unpredictable Nigerian road conditions, combining real-time driver tracking, automated dispatching, and AI route optimization.",
    tags: ["Logistics", "AI", "Optimization", "FastAPI"],
    bannerBg: "from-[#05299E] to-[#0A0A0A]",
    accentColor: "#1E3AFF",
    stats: [
      { label: "Fuel Cost Saved", value: "28%" },
      { label: "Daily Active Routes", value: "1,200+" },
      { label: "Solver Speed", value: "< 450ms" },
      { label: "On-Time Dispatch", value: "96.4%" },
    ],
    challenge: "Last-mile delivery and logistics fleets in urban hubs suffer heavy fuel waste and lost revenue due to traffic congestion, non-standard address formatting, dynamic road closures, and unoptimized multi-stop vehicle capacity constraints.",
    solution: "Engineered a high-performance Python FastAPI optimization solver service using metaheuristic algorithms tailored for CVRP with time windows. Paired it with an interactive Next.js dashboard featuring live Mapbox GL map tracking, dynamic fleet assignment, and a mobile-optimized driver portal.",
    result: "Cut average fleet fuel consumption by 28% while improving driver on-time delivery metrics to 96.4% across major distribution routes in Lagos and Abuja.",
    techStack: ["Next.js", "TypeScript", "FastAPI", "Python", "OR-Tools", "Mapbox GL", "Supabase Realtime"],
    liveUrl: "https://route-iq-vert.vercel.app",
    featured: true,
  },
  {
    slug: "askmydata",
    title: "ASKMYDATA",
    subtitle: "Natural Language AI Analytics Platform",
    category: "AI Product / Analytics",
    year: "2024",
    description: "AI-powered analytics engine allowing business teams to query structured databases in plain English and automatically generate live, interactive visualization dashboards.",
    tags: ["AI Product", "Analytics", "NLP", "DataViz"],
    bannerBg: "from-[#10B981] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    stats: [
      { label: "SQL Generated", value: "100k+" },
      { label: "Query Accuracy", value: "98.2%" },
      { label: "Time Saved/Week", value: "14 hrs" },
      { label: "Chart Render Speed", value: "120ms" },
    ],
    challenge: "Non-technical executive teams and product managers frequently wait days for data analytics teams to compile SQL reports, leading to delayed decision-making and bottlenecked engineering bandwidth.",
    solution: "Designed a conversational text-to-SQL compiler with robust schema reflection, guardrails against destructive queries, dynamic chart generation (Recharts/Chart.js), and direct CSV/PostgreSQL/Supabase dataset connections.",
    result: "Empowered non-technical stakeholders to query internal metrics in natural language, reducing ad-hoc data requests to engineering by 75% and accelerating executive reporting cycles.",
    techStack: ["Next.js 16", "React 19", "Tailwind CSS", "LangChain / OpenAI", "PostgreSQL", "Supabase", "Recharts"],
    liveUrl: "https://amd-drab.vercel.app",
    featured: true,
  },
  {
    slug: "jesus-envoys-church",
    title: "JESUS ENVOYS CHURCH",
    subtitle: "Community Outreach & Interactive Service Hub",
    category: "Web Design / Community",
    year: "2023",
    description: "A modern, community-first web platform built to maximize church outreach, streamline Sunday service streaming, manage event registrations, and facilitate online tithing.",
    tags: ["Web Design", "Community", "UX", "Media"],
    bannerBg: "from-[#1E3AFF] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    stats: [
      { label: "Monthly Visitors", value: "8,500+" },
      { label: "Live Stream Uptime", value: "99.9%" },
      { label: "Online Giving Growth", value: "+140%" },
      { label: "Load Time", value: "0.8s" },
    ],
    challenge: "The congregation relied on scattered social media links and legacy web pages, making it difficult for new visitors to find worship times, register for youth events, or participate in online giving.",
    solution: "Created a high-contrast, ultra-responsive digital hub with embedded YouTube/Vimeo live stream integration, clean sermon audio archives, an interactive church calendar, and frictionless Paystack giving.",
    result: "Boosted digital visitor engagement by over 200% and increased online recurring contributions by 140% within the first 60 days post-launch.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Paystack API", "Vercel"],
    liveUrl: "https://jesusenvoyschurch.netlify.app",
    featured: true,
  },
];
