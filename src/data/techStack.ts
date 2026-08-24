export interface TechItem {
  name: string;
  category: "Frontend" | "Backend & Data" | "AI & Integrations" | "Infrastructure";
  iconName: string;
  description: string;
}

export const TECH_STACK: TechItem[] = [
  // Frontend
  { name: "Next.js", category: "Frontend", iconName: "nextjs", description: "App Router, Server Components, SSR/SSG" },
  { name: "TypeScript", category: "Frontend", iconName: "typescript", description: "Type-safe robust architecture" },
  { name: "Tailwind CSS", category: "Frontend", iconName: "tailwind", description: "Utility-first responsive styling" },
  { name: "Framer Motion", category: "Frontend", iconName: "framer", description: "Fluid animations & page transitions" },
  { name: "Three.js / R3F", category: "Frontend", iconName: "three", description: "Interactive 3D canvas & GLSL shaders" },
  { name: "Flutter", category: "Frontend", iconName: "flutter", description: "Cross-platform mobile apps" },
  { name: "Figma", category: "Frontend", iconName: "figma", description: "High-fidelity UI/UX design & prototyping" },

  // Backend & Data
  { name: "Supabase", category: "Backend & Data", iconName: "supabase", description: "PostgreSQL, Auth, RLS, Edge Functions" },
  { name: "Python", category: "Backend & Data", iconName: "python", description: "FastAPI, data parsing, optimization algorithms" },
  { name: "PostgreSQL", category: "Backend & Data", iconName: "postgres", description: "Relational database modeling" },
  { name: "Node.js", category: "Backend & Data", iconName: "nodejs", description: "Event-driven runtime & REST APIs" },

  // AI & Integrations
  { name: "Google Antigravity", category: "AI & Integrations", iconName: "antigravity", description: "Autonomous coding & custom skill agents" },
  { name: "Prompt Engineering", category: "AI & Integrations", iconName: "prompt", description: "System prompts, structured JSON output, RAG" },
  { name: "OpenAI API", category: "AI & Integrations", iconName: "openai", description: "Function calling, embeddings, fine-tuning" },
  { name: "Flutterwave / Paystack", category: "AI & Integrations", iconName: "payment", description: "African B2B payments & escrow triggers" },

  // Infrastructure
  { name: "Vercel", category: "Infrastructure", iconName: "vercel", description: "Global edge deployment & analytics" },
  { name: "Git / GitHub", category: "Infrastructure", iconName: "github", description: "Version control & CI/CD workflows" },
  { name: "Docker", category: "Infrastructure", iconName: "docker", description: "Containerized service deployments" },
];

export const MARQUEE_ITEMS = [
  "Figma",
  "Next.js",
  "Flutter",
  "Supabase",
  "Vercel",
  "Google Antigravity",
  "Prompt Engineering",
  "Python",
  "Three.js",
  "TypeScript",
  "Tailwind CSS",
];
