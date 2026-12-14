export interface ProjectScreenshot {
  url: string;
  caption: string;
  type: "desktop" | "mobile" | "flow";
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  statusTag?: string;
  year: string;
  description: string;
  tags: string[];
  bannerBg: string;
  accentColor: string;
  role: string;
  roleDetail: string;
  overview: string;
  challenge: string;
  solution: string;
  features: ProjectFeature[];
  result: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  flowSteps?: { step: string; title: string; desc: string }[];
  screenshots: ProjectScreenshot[];
}

export const PROJECTS: Project[] = [
  {
    slug: "eleehia",
    title: "ELEEHIA",
    subtitle: "Personal & Family Healthcare Records Platform",
    category: "Healthcare & Family Records",
    statusTag: "Active",
    year: "2026",
    description:
      "A calm, private home for personal and family medical records — keeping lab results, prescriptions, doctor visits, and clinic permissions organized in one place.",
    tags: ["Healthcare", "Family Records", "Privacy", "Clinics"],
    bannerBg: "from-[#10B981] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated product build",
    roleDetail:
      "Built independently from concept to live product to help individuals, families, and clinics keep health records clear, private, and easy to share.",
    overview:
      "Eleehia is a personal and family healthcare platform designed for people and clinics across Nigeria and beyond. Instead of carrying paper folders from hospital to hospital, patients keep their medical history, vitals, lab reports, prescriptions, and maternal care notes in one private profile — and choose exactly which doctors, labs, or pharmacies can see them.",
    challenge:
      "Most families juggle scattered paper lab results, forgotten prescriptions, and repeated medical histories every time they visit a new clinic. On top of that, clinical lab reports are full of confusing numbers that leave patients anxious without clear context.",
    solution:
      "Built a connected healthcare workspace with dedicated spaces for Patients & Families, Doctors, Hospitals & Clinics, Diagnostic Labs, and Pharmacies. Patients get a clean overview of their vitals and checkup readiness, plain-English explanations of what their lab numbers mean, and simple one-tap switches to grant or revoke access for any provider.",
    features: [
      {
        title: "Unified Health & Family Profiles",
        description:
          "Track blood pressure, lab results, prescriptions, checkups, and dedicated maternal care records for yourself, children, or elderly parents under one account.",
      },
      {
        title: "Plain-English Lab Explanations",
        description:
          "Breaks down confusing test results into calm, everyday language, suggests helpful questions to ask your doctor, and clearly separates doctor notes from general health guides.",
      },
      {
        title: "One-Tap Privacy & Access Controls",
        description:
          "Turn record access on or off for any doctor, lab, or pharmacy in a single tap, backed by a clear activity log showing who viewed your file and when.",
      },
      {
        title: "Connected Care Network",
        description:
          "Dedicated portals allow verified doctors to add visit notes, labs to deliver confirmed test results straight to patients, and pharmacies to verify prescriptions and refills.",
      },
    ],
    result:
      "A complete, easy-to-navigate healthcare experience that puts patients in control of their medical history while keeping clinics, labs, and pharmacies in sync.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    liveUrl: "https://eleehia.vercel.app",
    featured: true,
    flowSteps: [
      {
        step: "01",
        title: "Create Your Profile",
        desc: "Store vitals, lab reports, prescriptions, and family or maternal care records in one place.",
      },
      {
        step: "02",
        title: "Understand Your Results",
        desc: "Read plain-language explanations of lab numbers and get helpful questions for your next visit.",
      },
      {
        step: "03",
        title: "Control Who Sees What",
        desc: "Grant or revoke access for your doctor, lab, or pharmacy anytime with a full viewing history.",
      },
      {
        step: "04",
        title: "Stay Connected to Care",
        desc: "Verified clinics, labs, and pharmacies send confirmed updates and refill reminders directly to you.",
      },
    ],
    screenshots: [
      {
        url: "/eleehia-hero.png",
        caption: "Eleehia Homepage, Vitals Overview & Care Readiness View",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Health Profile & Provider Permission Switches",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
        caption: "Connected Care Across Patients, Doctors, Labs & Pharmacies",
        type: "flow",
      },
    ],
  },
  {
    slug: "harmek-ai",
    title: "HARMEK AI",
    subtitle: "Smart Customer Messaging & Sales Assistant for Businesses",
    category: "Business Messaging & Sales",
    statusTag: "Active",
    year: "2026",
    description:
      "A customer communication platform that learns your exact products, prices, hours, and policies — answering enquiries 24/7, capturing leads, and handing complex chats smoothly to your team.",
    tags: ["Customer Support", "Sales", "Messaging", "Small Business"],
    bannerBg: "from-[#1E3AFF] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated product build",
    roleDetail:
      "Designed, built, and operated under ChrisBuilds to help product and service businesses reply to every customer quickly and accurately without sounding robotic.",
    overview:
      "HARMEK AI helps product and service businesses stay responsive around the clock. Business owners upload their product catalog, prices, delivery rules, and working hours in plain English. HARMEK then handles customer questions on their website, helps shoppers compare options, collects leads with consent, and passes tricky conversations to human staff with a quick summary.",
    challenge:
      "Growing businesses lose paying customers every evening and weekend simply because nobody is available to reply. Meanwhile, generic chat widgets often guess wrong prices, give outdated delivery details, or frustrate buyers who actually need a real person.",
    solution:
      "Built a standalone business messaging platform grounded strictly in each company's verified catalog and policies — so it never invents prices or promises things a business does not offer. It tracks customer preferences across conversations, flags unanswered questions so owners can turn them into FAQs with one click, and pauses automated replies the moment a staff member steps in.",
    features: [
      {
        title: "Plain-English Business Setup",
        description:
          "Add products, pricing, store hours, and delivery rules via simple text, spreadsheets, or webpage links — no coding or complicated setup needed.",
      },
      {
        title: "Accurate 24/7 Customer Replies",
        description:
          "Answers product, availability, and policy questions directly from verified business records, helping shoppers compare items and see accurate totals.",
      },
      {
        title: "Smooth Human Team Handoff",
        description:
          "When a request needs a person, the chat moves to a shared team inbox with a 3-point summary so staff can step in without asking the customer to repeat themselves.",
      },
      {
        title: "Lead Tracking & Gap Insights",
        description:
          "Captures interested buyers with their permission, respects quiet hours on follow-ups, and highlights common unanswered questions so your business knowledge keeps improving.",
      },
    ],
    result:
      "A dependable customer communication tool that helps businesses turn everyday website visitors into qualified enquiries and completed sales without losing the human touch.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    liveUrl: "https://harmekai.vercel.app",
    featured: true,
    flowSteps: [
      {
        step: "01",
        title: "Add Your Business Info",
        desc: "Upload your product list, prices, working hours, and policies in plain English.",
      },
      {
        step: "02",
        title: "Answer Enquiries 24/7",
        desc: "Visitors get fast, accurate answers grounded strictly in your verified records.",
      },
      {
        step: "03",
        title: "Guide & Capture Leads",
        desc: "Helps shoppers compare options, review totals, and leave their contact details with consent.",
      },
      {
        step: "04",
        title: "Hand Off to Staff",
        desc: "Complex questions move to your team inbox with a short summary while automated replies pause.",
      },
    ],
    screenshots: [
      {
        url: "/harmekai-hero.png",
        caption: "HARMEK AI Landing Experience & Live Customer Assistant",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        caption: "Conversation Insights, FAQ Updates & Lead Tracking",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
        caption: "Catalog Verification & Shared Team Inbox Handoff",
        type: "flow",
      },
    ],
  },
  {
    slug: "praisetiles",
    title: "PRAISETILES",
    subtitle: "Browser-First Gospel Rhythm Gaming Arena",
    category: "Browser Music Game",
    statusTag: "Active",
    year: "2026",
    description:
      "Play gospel and worship songs right in your browser with falling-key piano and guitar modes, live multiplayer rooms, daily streaks, and global leaderboards — no download required.",
    tags: ["Music Game", "Gospel", "Multiplayer", "Web App"],
    bannerBg: "from-[#7C3AED] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated product build",
    roleDetail:
      "Built independently to combine responsive music gameplay, curated gospel catalogs, and live social competition directly inside any web browser.",
    overview:
      "PraiseTiles turns gospel and worship music into an interactive rhythm game you can open and play immediately on your phone, tablet, or laptop. Players can jump in as guests or create an account to play solo piano or guitar, rehearse safely in practice mode, challenge friends in live multiplayer lobbies, and climb seasonal leaderboards.",
    challenge:
      "Most rhythm games require large app-store downloads, rarely feature curated gospel and worship music, and seldom work smoothly across both mobile touchscreens and desktop keyboards.",
    solution:
      "Created a fast, browser-first music arena with four distinct modes, instant guest sessions, and a flexible song studio where players can pick curated gospel favorites, search YouTube tracks, or upload their own audio files. Added built-in volume controls, motion toggles, daily praise streaks, ranks, and tournament brackets.",
    features: [
      {
        title: "Four Playable Modes",
        description:
          "Switch between Solo Piano (falling keys), Solo Guitar (arcade fretboard), Safe Practice Mode for relaxed rehearsal, and 4-player live Multiplayer rooms.",
      },
      {
        title: "Praise Studio Song Picker",
        description:
          "Browse curated gospel artists, stream tracks from YouTube, or upload your own audio file — with instant song previews before you play.",
      },
      {
        title: "Play Anywhere, Any Input",
        description:
          "Works smoothly with touchscreen taps, mouse clicks, or keyboard keys, plus built-in audio checks and reduced-motion controls.",
      },
      {
        title: "Streaks, Ranks & Tournaments",
        description:
          "Track daily praise streaks, level up through player ranks, challenge friends directly, and compete in community brackets and global leaderboards.",
      },
    ],
    result:
      "An engaging, zero-install music platform that brings worship listeners and rhythm gamers together across mobile and desktop.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    liveUrl: "https://praisetiles.vercel.app",
    featured: true,
    flowSteps: [
      {
        step: "01",
        title: "Enter the Arena",
        desc: "Play immediately as a guest or sign in to save your rank, streak, and leaderboard score.",
      },
      {
        step: "02",
        title: "Pick Your Mode",
        desc: "Choose Solo Piano, Solo Guitar, Practice Mode, or a 4-player live multiplayer room.",
      },
      {
        step: "03",
        title: "Choose a Song",
        desc: "Pick from gospel favorites, search YouTube Music, or upload your own track.",
      },
      {
        step: "04",
        title: "Play & Climb Ranks",
        desc: "Hit notes with touch, mouse, or keyboard and compete in challenges and tournaments.",
      },
    ],
    screenshots: [
      {
        url: "/praisetiles-hero.png",
        caption: "PraiseTiles Gospel Rhythm Arena & Featured Hymn Spotlight",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Touch Play & Song Selection Studio",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
        caption: "Multiplayer Lobbies, Tournaments & Global Leaderboard",
        type: "flow",
      },
    ],
  },
  {
    slug: "aurelia-grand-hotels",
    title: "AURELIA GRAND HOTELS",
    subtitle: "Luxury Hotel Experience & Direct Room Booking",
    category: "Hospitality & Direct Booking",
    statusTag: "Concept Build",
    year: "2024",
    description:
      "A luxury hotel website featuring immersive suite galleries, amenity previews, multi-currency pricing, and a smooth direct booking experience with zero third-party fees.",
    tags: ["Hospitality", "Hotel Booking", "Web Design", "Luxury"],
    bannerBg: "from-[#1E3AFF] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated concept build",
    roleDetail:
      "Built independently to craft a high-trust luxury hospitality experience that encourages guests to book directly on the hotel's own site.",
    overview:
      "Aurelia Grand Hotels is a digital flagship for luxury hospitality. It gives prospective guests a clear feel for the property through editorial suite photography, transparent pricing in their preferred currency, curated add-ons like spa sessions or private airport transfers, and a fast 3-step direct reservation flow.",
    challenge:
      "Boutique and luxury hotels lose a large share of revenue to third-party booking sites because their own websites feel dated, load slowly on mobile, or make reserving a room harder than it should be.",
    solution:
      "Designed a refined, fast-loading hospitality site focused on visual storytelling and booking clarity. Guests can filter suites by preference, view live dates and currency conversions, customize their stay with optional upgrades, and confirm their booking in minutes.",
    features: [
      {
        title: "Immersive Suite Galleries",
        description:
          "High-resolution room previews with clear layouts, amenities, and pricing so guests know exactly what they are booking.",
      },
      {
        title: "Multi-Currency Pricing",
        description:
          "International travelers can switch currencies effortlessly to view accurate nightly rates without manual conversions.",
      },
      {
        title: "Stay Upgrades & Add-Ons",
        description:
          "Guests can tailor their stay with spa packages, fine dining reservations, or private airport pickup during checkout.",
      },
      {
        title: "Commission-Free Direct Checkout",
        description:
          "A streamlined 3-step reservation process built for both desktop and mobile travelers to boost direct hotel bookings.",
      },
    ],
    result:
      "A polished hospitality experience that reflects luxury brand standards while making direct room reservations effortless on any device.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    liveUrl: "https://aureliagrand98.vercel.app",
    featured: true,
    flowSteps: [
      {
        step: "01",
        title: "Browse Suites",
        desc: "Explore room categories, high-resolution galleries, and included guest amenities.",
      },
      {
        step: "02",
        title: "Pick Dates & Currency",
        desc: "Choose check-in dates, guest count, and preferred display currency.",
      },
      {
        step: "03",
        title: "Customize Your Stay",
        desc: "Add spa treatments, fine dining, or private airport transfers to the booking.",
      },
      {
        step: "04",
        title: "Confirm Directly",
        desc: "Complete the reservation directly with the hotel with instant confirmation.",
      },
    ],
    screenshots: [
      {
        url: "/aurelia-hero.jpg",
        caption: "Aurelia Grand Luxury Hero, Suites Preview & Direct Booking View",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Suite Selection & Reservation Summary",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
        caption: "Amenities Showcase & Direct Checkout Flow",
        type: "flow",
      },
    ],
  },
  {
    slug: "kavex",
    title: "KAVEX",
    subtitle: "Africa's B2B Export Marketplace with Protected Payments",
    category: "Export Trade & Payments",
    statusTag: "Concept Build",
    year: "2024",
    description:
      "A verified Nigerian export marketplace connecting international buyers with local suppliers across agriculture, textiles, and industry — backed by step-by-step payment protection.",
    tags: ["Marketplace", "Exports", "Protected Payments", "Trade"],
    bannerBg: "from-[#1E3AFF] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated concept build",
    roleDetail:
      "Built independently to explore how safer payment workflows and clearer supplier verification can build trust in cross-border African trade.",
    overview:
      "KAVEX connects overseas buyers with verified Nigerian exporters across agriculture, textiles, electronics, and industrial goods. Every transaction runs through a transparent 5-step held-payment process so buyers never risk paying upfront for unshipped goods, and verified suppliers know funds are secured before they ship.",
    challenge:
      "International trade across African markets often stalls because of trust issues: buyers worry about paying before shipment, verifying whether a supplier is legitimate is slow, and getting timely quotes across time zones takes days.",
    solution:
      "Built a structured export marketplace combining verified supplier profiles, a 5-step protected payment flow (buyer pays into a safe holding account, supplier ships with tracked documents, buyer confirms delivery, and funds are released to the supplier), plus a 24/7 built-in trade helper for product sourcing and quote questions.",
    features: [
      {
        title: "5-Step Payment Protection",
        description:
          "Buyer funds are held safely until goods are shipped and confirmed, protecting both international buyers and local exporters.",
      },
      {
        title: "Verified Supplier Directory",
        description:
          "Browse vetted Nigerian exporters across agriculture, textiles, electronics, and industrial supply with clear business credentials.",
      },
      {
        title: "24/7 Trade & Quote Helper",
        description:
          "Helps overseas buyers ask about product specs, minimum order quantities, and export requirements anytime across time zones.",
      },
      {
        title: "Multi-Currency Settlement",
        description:
          "Supports smooth cross-border payments and direct local supplier payouts through Flutterwave.",
      },
    ],
    result:
      "A clear, trustworthy export marketplace experience that walks buyers and suppliers safely from initial quote all the way to verified payout.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Flutterwave", "Vercel"],
    liveUrl: "https://kavex-eight.vercel.app",
    featured: true,
    flowSteps: [
      {
        step: "01",
        title: "Buyer Pays Safely",
        desc: "Buyer places an order and funds are locked in a protected holding account.",
      },
      {
        step: "02",
        title: "KAVEX Holds Funds",
        desc: "Supplier credentials are checked and funds stay secure until dispatch.",
      },
      {
        step: "03",
        title: "Supplier Ships Order",
        desc: "Verified exporter ships the goods with tracked shipping documentation.",
      },
      {
        step: "04",
        title: "Buyer Confirms Delivery",
        desc: "Buyer inspects the shipment and confirms everything matches the order.",
      },
      {
        step: "05",
        title: "Payout Released",
        desc: "Held funds unlock immediately and settle directly to the supplier.",
      },
    ],
    screenshots: [
      {
        url: "/kavex-hero.png",
        caption: "KAVEX Export Catalog & Verified Supplier Directory",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
        caption: "Protected Payment Lock & Order Tracking Screen",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
        caption: "24/7 Trade Sourcing & Quote Helper",
        type: "flow",
      },
    ],
  },
  {
    slug: "routeiq",
    title: "ROUTEIQ",
    subtitle: "Smart Delivery Route Planner for Busy City Roads",
    category: "Delivery & Fleet Planning",
    statusTag: "Concept Build",
    year: "2024",
    description:
      "A delivery and fleet planning tool built for unpredictable Nigerian road conditions — organizing multi-stop routes, assigning drivers, and tracking active deliveries on a live map.",
    tags: ["Logistics", "Delivery Planning", "Live Maps", "Operations"],
    bannerBg: "from-[#05299E] to-[#0A0A0A]",
    accentColor: "#1E3AFF",
    role: "Self-initiated concept build",
    roleDetail:
      "Built independently to help local delivery teams cut fuel waste, plan better multi-stop runs, and track drivers in real time.",
    overview:
      "RouteIQ helps logistics managers and delivery teams plan faster, more efficient daily runs. Instead of manually guessing which van should take which orders across Lagos traffic, dispatchers upload their delivery stops and let RouteIQ organize the best route order, balance vehicle loads, and send clear instructions to each driver.",
    challenge:
      "Last-mile delivery fleets lose hours and burn extra fuel every day due to heavy city traffic, inconsistent street addresses, sudden road closures, and poorly planned multi-stop driver schedules.",
    solution:
      "Built a clean operations dashboard paired with a fast route-planning backend and interactive live map. Dispatchers can ingest bulk orders, automatically group stops by truck capacity and delivery windows, monitor drivers on the road, and share a mobile-friendly turn-by-turn view with every rider.",
    features: [
      {
        title: "Automatic Multi-Stop Planning",
        description:
          "Turns a messy list of daily orders into logical, time-saving delivery sequences balanced across available vans or bikes.",
      },
      {
        title: "Live Operations Map",
        description:
          "See every active route, stop status, and driver position on one clean map without constant phone calls.",
      },
      {
        title: "Vehicle Load & Time Windows",
        description:
          "Respects how much each vehicle can carry and ensures time-sensitive deliveries arrive when customers expect them.",
      },
      {
        title: "Mobile Driver View",
        description:
          "Gives drivers a simple phone screen showing their next stop, route directions, and quick delivery check-offs.",
      },
    ],
    result:
      "An end-to-end dispatch and routing workspace that makes multi-vehicle delivery planning faster, clearer, and easier to monitor.",
    techStack: ["Next.js", "TypeScript", "Python", "FastAPI", "Mapbox", "Supabase"],
    liveUrl: "https://route-iq-vert.vercel.app",
    featured: true,
    flowSteps: [
      {
        step: "01",
        title: "Upload Daily Orders",
        desc: "Import delivery addresses along with package sizes and preferred drop-off times.",
      },
      {
        step: "02",
        title: "Build Optimal Routes",
        desc: "Automatically groups stops and calculates the fastest route order for each vehicle.",
      },
      {
        step: "03",
        title: "Dispatch on Live Map",
        desc: "Review routes visually on the map and assign them to available drivers in one click.",
      },
      {
        step: "04",
        title: "Track Every Delivery",
        desc: "Drivers follow their mobile stop list while dispatchers watch live progress.",
      },
    ],
    screenshots: [
      {
        url: "/routeiq-dashboard.jpg",
        caption: "Lagos Operations Command Center & Active Dispatch Overview",
        type: "desktop",
      },
      {
        url: "/routeiq-optimizer.png",
        caption: "Route Planner & Interactive City Map",
        type: "flow",
      },
      {
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Driver Stop List & Live Progress View",
        type: "mobile",
      },
    ],
  },
  {
    slug: "askmydata",
    title: "ASKMYDATA",
    subtitle: "Ask Questions About Your Business Numbers in Plain English",
    category: "Business Reports & Charts",
    statusTag: "Concept Build",
    year: "2024",
    description:
      "A business reporting tool that lets founders and managers type everyday questions about their company data and instantly get clear, interactive charts — no spreadsheets or coding required.",
    tags: ["Analytics", "Reports", "Charts", "Business Tools"],
    bannerBg: "from-[#10B981] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated concept build",
    roleDetail:
      "Built independently so non-technical business teams can get fast answers from their own data without waiting days for custom reports.",
    overview:
      "AskMyData gives founders, operations leads, and managers a simple way to explore their business numbers. Instead of digging through giant spreadsheets or waiting for a technical team to pull reports, you simply type a question like \"Show our monthly revenue by region\" and immediately see a clean, interactive chart.",
    challenge:
      "Decision-makers often wait days for data analysts or engineers just to answer straightforward business questions — slowing down pricing, marketing, and inventory decisions.",
    solution:
      "Built a clean, read-only reporting workspace where teams connect their spreadsheets or business databases and ask questions in plain English. Built-in safety checks ensure company data can only be read, never accidentally edited or deleted, while automatically picking the clearest chart type for every answer.",
    features: [
      {
        title: "Plain-English Question Bar",
        description:
          "Ask questions the same way you would ask a colleague — no formulas, filters, or coding syntax needed.",
      },
      {
        title: "Instant Interactive Charts",
        description:
          "Automatically chooses clean bar, line, or comparison charts so trends and outliers stand out right away.",
      },
      {
        title: "Safe Read-Only Access",
        description:
          "Strict safety checks make sure queries can only view numbers and never alter or overwrite your business records.",
      },
      {
        title: "Spreadsheet & Database Friendly",
        description:
          "Works with uploaded CSV files as well as live company databases for up-to-date reporting.",
      },
    ],
    result:
      "A fast, approachable reporting experience that puts everyday business insights directly into the hands of founders and managers.",
    techStack: ["Next.js", "React", "Tailwind CSS", "PostgreSQL", "Supabase", "Recharts"],
    liveUrl: "https://amd-drab.vercel.app",
    featured: true,
    flowSteps: [
      {
        step: "01",
        title: "Type Your Question",
        desc: "Ask in plain English, like 'Show Q3 revenue by city' or 'Top 10 products this month.'",
      },
      {
        step: "02",
        title: "Safe Data Lookup",
        desc: "Your question is translated into a safe, read-only lookup against your connected data.",
      },
      {
        step: "03",
        title: "Instant Results",
        desc: "Clean numbers are pulled in seconds with clear labels and totals.",
      },
      {
        step: "04",
        title: "Explore Visual Charts",
        desc: "The answer renders immediately as an interactive chart you can inspect and share.",
      },
    ],
    screenshots: [
      {
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        caption: "Plain-English Question Bar & Live Chart Workspace",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Business Summary View",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
        caption: "Verified Data Breakdown & Report Export",
        type: "flow",
      },
    ],
  },
  {
    slug: "jesus-envoys-church",
    title: "JESUS ENVOYS CHURCH",
    subtitle: "Community Outreach & Interactive Service Hub",
    category: "Church & Community Hub",
    statusTag: "Concept Build",
    year: "2023",
    description:
      "A welcoming church website designed to keep members and first-time visitors connected with Sunday live streams, sermon replays, event sign-ups, and simple online giving.",
    tags: ["Community", "Live Streaming", "Events", "Giving"],
    bannerBg: "from-[#1E3AFF] to-[#0A0A0A]",
    accentColor: "#39FF6A",
    role: "Self-initiated concept build",
    roleDetail:
      "Built independently to give faith-based communities a warm, modern digital home for services, events, and effortless online giving.",
    overview:
      "Jesus Envoys Church is a central online hub for congregation members and newcomers alike. It brings Sunday live broadcasts, archived sermons, upcoming youth and community events, service times, and simple Paystack giving together in one clean, mobile-friendly space.",
    challenge:
      "Members and newcomers had to hunt across scattered social media pages to find Sunday service times, replay past sermons, sign up for church events, or give online.",
    solution:
      "Designed an inviting, fast-loading church portal where everything is one tap away — embedded live service streams, organized sermon archives, a clear church event calendar, and a smooth online giving flow.",
    features: [
      {
        title: "Live Sunday Streaming",
        description:
          "Watch live services directly on the site from any phone, tablet, or computer without jumping between apps.",
      },
      {
        title: "Sermon Replay Library",
        description:
          "Catch up on past messages anytime with cleanly organized video and audio sermon archives.",
      },
      {
        title: "Event Calendar & Sign-Ups",
        description:
          "Stay up to date on youth programs, outreach drives, and special services with quick registration.",
      },
      {
        title: "Simple Online Giving",
        description:
          "Fast, transparent tithe and offering support powered by Paystack for local and diaspora members.",
      },
    ],
    result:
      "A welcoming, easy-to-use community website that helps members stay connected throughout the week.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Paystack", "Vercel"],
    liveUrl: "https://jesusenvoyschurch.netlify.app",
    featured: true,
    flowSteps: [
      {
        step: "01",
        title: "Plan a Visit",
        desc: "First-time visitors quickly see service times, location details, and what to expect.",
      },
      {
        step: "02",
        title: "Watch Live or Replay",
        desc: "Join Sunday services live or catch up on past sermons from the media archive.",
      },
      {
        step: "03",
        title: "Join Church Events",
        desc: "Browse upcoming community programs and register in seconds.",
      },
      {
        step: "04",
        title: "Give Online Easily",
        desc: "Support church outreach and tithing securely through Paystack.",
      },
    ],
    screenshots: [
      {
        url: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80",
        caption: "Church Homepage & Sunday Live Stream Player",
        type: "desktop",
      },
      {
        url: "https://images.unsplash.com/photo-1510519138161-584459ef1967?auto=format&fit=crop&w=800&q=80",
        caption: "Mobile Event Sign-Up & Sermon Archive",
        type: "mobile",
      },
      {
        url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
        caption: "Online Giving & Community Outreach Hub",
        type: "flow",
      },
    ],
  },
];
