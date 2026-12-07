import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE_CONFIG.name} — full-stack web, mobile, database, and networking projects, internships, and collaborations.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact | ${SITE_CONFIG.name}`,
    description: `Reach out to ${SITE_CONFIG.name} for software engineering projects, collaborations, and opportunities.`,
    url: "/contact",
  },
};

export default function ContactPage() {
  return <Contact />;
}
