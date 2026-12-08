export interface ProjectScreenshot {
  url: string;
  caption: string;
  type: "desktop" | "mobile" | "flow";
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  statusTag?: string; // e.g. "Concept Build" or "Active"
  year: string;
  description: string;
  tags: string[];
  bannerBg: string;
  accentColor: string;
  role: string; // "Self-initiated concept build"
  roleDetail: string; // Positive framing e.g., "Built independently to explore [problem space], from architecture through UI."
  overview: string;
  challenge: string;
  solution: string;
  result: string; // Qualitative outcome
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  flowSteps?: { step: string; title: string; desc: string }[];
  screenshots: ProjectScreenshot[];
}

export const PROJECTS: Project[] = [
  {
    slug: "aurelia-grand-hotels",
    title: "AURELIA GRAND HOTELS",
    subtitle: "Luxury Hospitality & Direct Booking Engine",
    category: "Luxury Hospitality / Web Design / Booking Engine",
    statusTag: "Concept Build",
    year: "2024",
    description: "A luxury hospitality digital experience featuring immersive suite previews, interactive amenity showcases, dynamic currency selector, and a seamless direct reservation booking flow.",
    tags: ["Luxury Hospitality", "Web Design", "Booking Engine", "UX"],
    bannerBg: "from-[#1E3AFF] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated concept build",
    roleDetail: "Built independently to showcase luxury hospitality UI, fast booking flows, and high-converting brand aesthetics.",
    overview: "Aurelia Grand Hotels is a premium digital web application designed for luxury hospitality brands. It combines elegant typography, fluid transitions, and a streamlined direct reservation engine to maximize commission-free direct room bookings.",
    challenge: "Boutique luxury hotels frequently lose direct revenue to high-commission Online Travel Agencies (OTAs) due to outdated web booking interfaces, slow mobile rendering, and fragmented guest experience touchpoints.",
    solution: "Engineered a high-contrast, ultra-responsive digital hospitality portal featuring dynamic suite customization, interactive guest amenity filters, multi-currency switching, and a frictionless 3-step checkout reservation flow.",
    result: "Resulted in a high-speed luxury hospitality web experience optimized for direct room reservations, mobile guests, and brand prestige.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    liveUrl: "https://aureliagrand98.vercel.app",
    featured: true,
    flowSteps: [
      { step: "01", title: "Suite Selection", desc: "Guest selects luxury room category & views interactive suite amenity gallery." },
      { step: "02", title: "Dates & Guest Config", desc: "Interactive calendar checks live room availability & currency options." },
      { step: "03", title: "Add-On Upgrades", desc: "Guests select spa, fine dining, or private airport transfer packages." },
      { step: "04", title: "Direct Reservation", desc: "Instant reservation confirmation with zero third-party OTA commissions." },
    ],
    screenshots: [
      {
        url: "/aurelia-hero.jpg",
        caption: "Aurelia Grand Luxury Hero, Suites Preview & Booking Engine Showcase",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Suite Booking & Guest Amenities View",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
        caption: "Direct Reservation Booking Engine & Add-On Selection",
        type: "flow",
      },
    ],
  },
  {
    slug: "kavex",
    title: "KAVEX",
    subtitle: "Africa's B2B Export Marketplace",
    category: "Fintech / Marketplace / AI",
    statusTag: "Concept Build",
    year: "2024",
    description: "Verified Nigerian export marketplace connecting sellers and products across agriculture, textiles, electronics, and industrial sectors with escrow-backed international payments and 24/7 AI trade assistance.",
    tags: ["Fintech", "Marketplace", "AI", "Escrow"],
    bannerBg: "from-[#1E3AFF] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated concept build",
    roleDetail: "Built independently to explore trust mechanisms in cross-border B2B trade, from escrow smart-contract architecture through high-converting UI design.",
    overview: "Kavex is a B2B export marketplace engineered to solve international buyer trust bottlenecks in African cross-border trade. It combines a 5-step escrow payment gate, Flutterwave KYB supplier verification, and automated 24/7 trade inquiry sourcing.",
    challenge: "Cross-border trading across African markets faced deep trust bottlenecks: high fraud rates in pre-shipment payments, complex multi-currency conversion, supplier identity spoofing, and tedious manual trade inquiry resolution for overseas buyers.",
    solution: "Built a 5-step escrow-protected trade architecture (Buyer Pays Escrow → Kavex Holds Funds → Supplier Ships → Buyer Confirms → Payout Released). Integrated Flutterwave KYB identity verification and implemented a 24/7 RAG-powered AI sourcing assistant to handle quote requests, custom specifications, and trade compliance queries.",
    result: "Resulted in a fully functional escrow-protected marketplace flow, from supplier verification through automated trade inquiry AI and payout release.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Flutterwave API", "OpenAI / Python RAG", "Vercel"],
    liveUrl: "https://kavex-eight.vercel.app",
    featured: true,
    flowSteps: [
      { step: "01", title: "Buyer Pays Escrow", desc: "Buyer places order; funds are locked in secure escrow wallet." },
      { step: "02", title: "Kavex Holds Funds", desc: "System verifies KYB identity & locks funds until dispatch." },
      { step: "03", title: "Supplier Ships", desc: "Verified seller dispatches goods with tracked bill of lading." },
      { step: "04", title: "Buyer Confirms", desc: "Buyer inspects delivery & triggers digital confirmation." },
      { step: "05", title: "Payout Released", desc: "Escrow unlocks instantly & settles seller payout via Flutterwave." },
    ],
    screenshots: [
      {
        url: "/kavex-hero.png",
        caption: "B2B Export Marketplace Catalog & Verified Supplier Directory",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
        caption: "5-Step Escrow Lock & Payment Gateway UI",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
        caption: "24/7 AI Sourcing & Quote Assistant Interface",
        type: "flow",
      },
    ],
  },
  {
    slug: "routeiq",
    title: "ROUTEIQ",
    subtitle: "Geospatial Fleet Routing Engine for CVRP",
    category: "Logistics / AI / Optimization",
    statusTag: "Concept Build",
    year: "2024",
    description: "Solving the Capacitated Vehicle Routing Problem (CVRP) tuned for unpredictable Nigerian road conditions, combining real-time driver tracking, automated dispatching, and AI route optimization.",
    tags: ["Logistics", "AI", "Optimization", "FastAPI"],
    bannerBg: "from-[#05299E] to-[#0A0A0A]",
    accentColor: "#1E3AFF",
    role: "Self-initiated concept build",
    roleDetail: "Built independently to solve last-mile delivery bottlenecks in dense urban centers, from metaheuristic OR-Tools solver algorithm design through real-time GIS dashboard UI.",
    overview: "RouteIQ is an intelligent geospatial fleet optimization platform. It resolves multi-stop vehicle capacity constraints against live traffic conditions, lowering fleet fuel overhead while offering real-time driver telemetry.",
    challenge: "Last-mile delivery and logistics fleets in urban hubs suffer heavy fuel waste and lost revenue due to traffic congestion, non-standard address formatting, dynamic road closures, and unoptimized multi-stop vehicle capacity constraints.",
    solution: "Engineered a high-performance Python FastAPI optimization solver service using metaheuristic algorithms tailored for CVRP with time windows. Paired it with an interactive Next.js dashboard featuring live Mapbox GL map tracking, dynamic fleet assignment, and a mobile-optimized driver portal.",
    result: "Resulted in an end-to-end fleet routing engine capable of computing sub-second multi-vehicle route schedules with live driver tracking.",
    techStack: ["Next.js", "TypeScript", "FastAPI", "Python", "OR-Tools", "Mapbox GL", "Supabase Realtime"],
    liveUrl: "https://route-iq-vert.vercel.app",
    featured: true,
    flowSteps: [
      { step: "01", title: "Orders Ingestion", desc: "Bulk address payloads ingested with capacity & time windows." },
      { step: "02", title: "CVRP Solver Execution", desc: "FastAPI engine runs metaheuristics to find optimal route matrix." },
      { step: "03", title: "Map Dispatching", desc: "Routes rendered on Mapbox GL with driver assignments." },
      { step: "04", title: "Driver Portal Execution", desc: "Mobile turn-by-turn portal streams live location telemetry." },
    ],
    screenshots: [
      {
        url: "/routeiq-dashboard.jpg",
        caption: "Lagos Operations Command Center & Active Dispatch Matrix",
        type: "desktop",
      },
      {
        url: "/routeiq-optimizer.png",
        caption: "Route Planning Optimizer & Geospatial Map Matrix",
        type: "flow",
      },
      {
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Driver Portal with Turn-by-Turn Telemetry",
        type: "mobile",
      },
    ],
  },
  {
    slug: "askmydata",
    title: "ASKMYDATA",
    subtitle: "Natural Language AI Analytics Platform",
    category: "AI Product / Analytics",
    statusTag: "Concept Build",
    year: "2024",
    description: "AI-powered analytics engine allowing business teams to query structured databases in plain English and automatically generate live, interactive visualization dashboards.",
    tags: ["AI Product", "Analytics", "NLP", "DataViz"],
    bannerBg: "from-[#10B981] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated concept build",
    roleDetail: "Built independently to bridge non-technical teams with relational database insights, from LLM AST schema reflection to dynamic React charting.",
    overview: "AskMyData allows business managers and executives to query SQL databases directly using conversational plain English, instantly returning synthesized chart dashboards without waiting for data teams.",
    challenge: "Non-technical executive teams and product managers frequently wait days for data analytics teams to compile SQL reports, leading to delayed decision-making and bottlenecked engineering bandwidth.",
    solution: "Designed a conversational text-to-SQL compiler with robust schema reflection, guardrails against destructive queries, dynamic chart generation (Recharts/Chart.js), and direct CSV/PostgreSQL/Supabase dataset connections.",
    result: "Resulted in a responsive conversational analytics platform capable of turning unstructured text prompts into validated SQL queries and live visual charts in under 200ms.",
    techStack: ["Next.js 16", "React 19", "Tailwind CSS", "LangChain / OpenAI", "PostgreSQL", "Supabase", "Recharts"],
    liveUrl: "https://amd-drab.vercel.app",
    featured: true,
    flowSteps: [
      { step: "01", title: "Plain English Prompt", desc: "User types natural language query (e.g. 'Show Q3 revenue by country')." },
      { step: "02", title: "AST & SQL Compilation", desc: "LLM reflects schema context and generates safe read-only SQL." },
      { step: "03", title: "Database Execution", desc: "Query runs against PostgreSQL with execution timeouts." },
      { step: "04", title: "Instant Chart Render", desc: "Response auto-selects and renders interactive Recharts layout." },
    ],
    screenshots: [
      {
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        caption: "Conversational Query Bar & Dynamic Recharts Workspace",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Analytics Dashboard View",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
        caption: "SQL Compiler Output & Guardrail Verification Terminal",
        type: "flow",
      },
    ],
  },
  {
    slug: "jesus-envoys-church",
    title: "JESUS ENVOYS CHURCH",
    subtitle: "Community Outreach & Interactive Service Hub",
    category: "Web Design / Community",
    statusTag: "Concept Build",
    year: "2023",
    description: "A modern, community-first web platform built to maximize church outreach, streamline Sunday service streaming, manage event registrations, and facilitate online tithing.",
    tags: ["Web Design", "Community", "UX", "Media"],
    bannerBg: "from-[#1E3AFF] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated concept build",
    roleDetail: "Built independently to demonstrate modern media delivery and frictionless giving UX for community-driven organizations.",
    overview: "A digital outreach hub for community engagement, combining high-definition live stream embedding, archived sermon player, event registration, and instant digital giving.",
    challenge: "The congregation relied on scattered social media links and legacy web pages, making it difficult for new visitors to find worship times, register for youth events, or participate in online giving.",
    solution: "Created a high-contrast, ultra-responsive digital hub with embedded YouTube/Vimeo live stream integration, clean sermon audio archives, an interactive church calendar, and frictionless Paystack giving.",
    result: "Resulted in a high-speed community web platform with integrated digital giving and live video streaming.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Paystack API", "Vercel"],
    liveUrl: "https://jesusenvoyschurch.netlify.app",
    featured: true,
    screenshots: [
      {
        url: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80",
        caption: "Church Outreach Hero & Live Stream Player",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1510519138161-584459ef1967?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Event Registration & Sermon Player",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
        caption: "Paystack Giving Gateway & Community Portal",
        type: "flow",
      },
    ],
  },
  {
    slug: "eleehia",
    title: "ELEEHIA",
    subtitle: "Personal & Family Healthcare Records Platform",
    category: "Healthtech / Digital Health / AI",
    statusTag: "Active",
    year: "2026",
    description: "Privacy-first personal and family healthcare platform centralizing medical records, lab results, prescriptions, and doctor visits — with plain-language lab explanations and one-tap provider consent controls.",
    tags: ["Healthtech", "Medical Records", "AI Guide", "Privacy"],
    bannerBg: "from-[#10B981] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated product build",
    roleDetail: "Built independently to unify fragmented family medical histories, lab results, and provider consent workflows across patients, doctors, labs, and pharmacies.",
    overview: "Eleehia is a calm, privacy-first home for personal and family healthcare across Nigeria and beyond. It brings medical histories, vitals, lab results, prescriptions, and maternal care into one unified profile while connecting patients to verified doctors, hospitals, diagnostic laboratories, and pharmacies.",
    challenge: "Patients and caregivers routinely lose paper lab reports, repeat medical histories across clinics, struggle to decode clinical lab numbers, and lack granular control over which providers can access their sensitive health records.",
    solution: "Engineered a multi-role digital health ecosystem covering Patients & Families, Doctors, Hospitals & Clinics, Laboratories, Pharmacies, and Admin Verification. Features include a unified vitals and Care Readiness dashboard, an interactive plain-language Health Guide that separates doctor-confirmed notes from AI explanations, and one-tap provider consent toggles with full access timelines.",
    result: "Resulted in a cohesive, privacy-first digital health platform connecting patient/family records, maternal care, and verified clinical workflows under one roof.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    liveUrl: "https://eleehia.vercel.app",
    featured: true,
    flowSteps: [
      { step: "01", title: "Unified Health Profile", desc: "Patients & families centralize vitals, lab reports, prescriptions, and maternal care records." },
      { step: "02", title: "Plain-Language Clarity", desc: "Interactive Health Guide translates lab metrics and suggests doctor follow-up questions." },
      { step: "03", title: "Consent & Access Control", desc: "One-tap toggles grant or revoke record access per doctor, lab, or pharmacy with an audit timeline." },
      { step: "04", title: "Verified Care Ecosystem", desc: "Verified doctors, hospitals, labs, and pharmacies coordinate notes, results, and refills directly." },
    ],
    screenshots: [
      {
        url: "/eleehia-hero.png",
        caption: "Eleehia Hero, Unified Vitals & Care Readiness Dashboard",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Family Health Profile & Provider Consent Controls",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
        caption: "Connected Clinical Ecosystem (Patients, Doctors, Labs & Pharmacies)",
        type: "flow",
      },
    ],
  },
  {
    slug: "harmek-ai",
    title: "HARMEK AI",
    subtitle: "Intelligent Business Communication & Customer Engagement Platform",
    category: "AI Product / SaaS / Automation",
    statusTag: "Active",
    year: "2026",
    description: "Standalone customer engagement and conversational AI platform that learns a business's exact catalog, pricing, and policies to handle 24/7 enquiries, qualify leads, and hand off seamlessly to staff.",
    tags: ["AI Product", "SaaS", "Customer Engagement", "BM25 + LLM"],
    bannerBg: "from-[#1E3AFF] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated product build",
    roleDetail: "Built and operated under ChrisBuilds to give product and service businesses grounded, hallucination-resistant AI customer communication without fragile prompts.",
    overview: "HARMEK AI is an intelligent business communication platform designed to understand a company's products, services, pricing, operating hours, and tone of voice in plain language — turning website and messaging enquiries into qualified leads and sales opportunities 24/7.",
    challenge: "Small and growing businesses lose high-intent enquiries outside business hours, while generic LLM chatbots frequently hallucinate prices, invent delivery policies, or fail to hand off complex conversations cleanly to human staff.",
    solution: "Architected a hybrid Native HARMEK Intelligence Engine (deterministic intent detection, BM25 catalog retrieval, entity extraction, and confidence thresholds requiring zero external API keys) paired with optional server-side OpenAI, Anthropic, or Gemini enhancement behind a post-generation fact verifier. Includes a 5-step engagement workflow, unified staff inbox with 3-point Agent Handoff Briefs, autonomous opt-out-aware follow-ups, and database-backed conversation analytics.",
    result: "Resulted in a production-ready conversational commerce platform with zero-hallucination catalog grounding, human handoff workflows, and measurable conversation analytics.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "BM25 Retrieval", "OpenAI / Anthropic / Gemini", "Vercel"],
    liveUrl: "https://harmekai.vercel.app",
    featured: true,
    flowSteps: [
      { step: "01", title: "Catalog & Policy Ingestion", desc: "Businesses upload CSV catalogs, pricing, hours, and policies in plain language." },
      { step: "02", title: "Grounded 24/7 Replies", desc: "Native HARMEK engine + optional verified LLM answers enquiries from verified records." },
      { step: "03", title: "Lead Capture & Guidance", desc: "Guides comparisons, verified subtotals, and captures consented customer leads." },
      { step: "04", title: "3-Point Staff Handoff", desc: "Complex enquiries escalate to a unified inbox with a 3-point brief, pausing automation." },
    ],
    screenshots: [
      {
        url: "/harmekai-hero.png",
        caption: "HARMEK AI Platform Hero & Live Conversational Assistant Widget",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        caption: "Conversation Analytics, FAQ Gap Detection & Lead Tracking",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
        caption: "Native Intelligence Engine & Post-Generation Fact Verifier Pipeline",
        type: "flow",
      },
    ],
  },
  {
    slug: "praisetiles",
    title: "PRAISETILES",
    subtitle: "Browser-First Gospel Rhythm Gaming Arena",
    category: "Gaming / Interactive Media / Web App",
    statusTag: "Active",
    year: "2026",
    description: "Browser-first gospel rhythm gaming arena featuring falling-key piano and arcade-fretboard guitar modes, live multiplayer lobbies, tournaments, leaderboards, and YouTube or uploaded track playback.",
    tags: ["Web Gaming", "Interactive Audio", "Multiplayer", "Next.js"],
    bannerBg: "from-[#7C3AED] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated product build",
    roleDetail: "Built independently to bring responsive, multi-input gospel rhythm gameplay, real-time multiplayer lobbies, and competitive leaderboards directly into the browser.",
    overview: "PraiseTiles is a browser-first gospel rhythm gaming platform where players experience worship and gospel music interactively across touch, mouse, and keyboard controls — complete with solo modes, safe rehearsal, live multiplayer rooms, and global tournaments.",
    challenge: "Rhythm games typically require heavy native app downloads, lack curated gospel and worship catalogs, and rarely support instant guest play across both mobile touchscreens and desktop keyboards.",
    solution: "Engineered a responsive browser-first rhythm arena supporting 4 game modes (Solo Piano Falling Keys, Solo Guitar Arcade Fretboard, Practice Mode, and 4-player Realtime Multiplayer), instant guest sessions, Praise Studio song selection (Search & Stream, YouTube Music, and File Upload), built-in audio diagnostics and motion toggles, plus ranks, daily praise streaks, and tournament brackets.",
    result: "Resulted in a zero-install, multi-input gospel rhythm platform combining interactive audio gameplay, social challenges, and live multiplayer competition.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Web Audio API", "Supabase Realtime", "Vercel"],
    liveUrl: "https://praisetiles.vercel.app",
    featured: true,
    flowSteps: [
      { step: "01", title: "Enter the Arena", desc: "Jump in immediately as a guest or sign in to track ranks, streaks, and leaderboard standings." },
      { step: "02", title: "Choose Game Mode", desc: "Select Solo Piano, Solo Guitar, Safe Practice Mode, or 4-player Realtime Multiplayer." },
      { step: "03", title: "Praise Studio Catalog", desc: "Pick from curated gospel tracks, YouTube Music, or upload a custom audio file." },
      { step: "04", title: "Play & Compete", desc: "Play via touch, mouse, or keyboard and climb global ranks, challenges, and tournament brackets." },
    ],
    screenshots: [
      {
        url: "/praisetiles-hero.png",
        caption: "PraiseTiles Gospel Rhythm Arena Hero & Featured Hymn Spotlight",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Touch Rhythm Gameplay & Praise Studio Track Picker",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
        caption: "Multiplayer Lobbies, Tournaments & Global Leaderboard Flow",
        type: "flow",
      },
    ],
  },
];
