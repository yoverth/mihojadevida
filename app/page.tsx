import type { Metadata } from "next";
import IntroLoader from "@/components/IntroLoader";
import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import TechStack from "@/components/TechStack";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Software Engineer`,
  description: SITE_CONFIG.defaultDescription,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <IntroLoader />
      <Hero />
      <SelectedWork />
      <TechStack />
    </>
  );
}
