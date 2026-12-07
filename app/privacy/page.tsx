import type { Metadata } from "next";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_CONFIG.name}'s portfolio handles contact form messages, browser preferences, and anonymized analytics.`,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: `Privacy Policy | ${SITE_CONFIG.name}`,
    description: `Data collection, contact form handling, and privacy practices for ${SITE_CONFIG.name}'s portfolio.`,
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return <PrivacyPolicy />;
}
