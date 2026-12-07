import type { Metadata } from "next";
import AboutClient from "@/components/AboutClient";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Me",
  description: `Learn more about ${SITE_CONFIG.name} — ${SITE_CONFIG.roleEn} specializing in web, mobile, relational databases, and networking.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Me | ${SITE_CONFIG.name}`,
    description: `Background, technical stack, and engineering focus of ${SITE_CONFIG.name}.`,
    url: "/about",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
