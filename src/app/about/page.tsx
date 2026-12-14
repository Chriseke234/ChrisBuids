import type { Metadata } from "next";
import { AboutExperience } from "@/components/about/AboutExperience";

export const metadata: Metadata = {
  title: "About Chris | Chinazo Christopher Eke — ChrisBuilds",
  description:
    "Hey, I'm Christopher — you can call me Chris. A 24-year-old product builder, engineer, and curious mind passionate about AI, emerging technology, anime, 3D, and CGI.",
  openGraph: {
    title: "About Chris | Chinazo Christopher Eke — ChrisBuilds",
    description:
      "Product builder. Engineer. Curious mind. Exploring AI, emerging technology, anime, 3D & CGI, and turning ideas into real digital products.",
  },
};

export default function AboutPage() {
  return <AboutExperience />;
}
