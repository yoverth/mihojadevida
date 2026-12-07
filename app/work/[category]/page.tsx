import { notFound } from "next/navigation";
import type { Metadata } from "next";
import WorkCategoryPageClient from "@/components/work/WorkCategoryPageClient";
import { projects } from "@/lib/projects";
import { SITE_CONFIG } from "@/lib/site";

type WorkFilter = "all" | "web-uiux" | "mobile";

const validFilters: WorkFilter[] = ["all", "web-uiux", "mobile"];

interface PageProps {
  params: {
    category: string;
  };
}

export function generateStaticParams() {
  return validFilters.map((category) => ({ category }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const { category } = params;
  if (!validFilters.includes(category as WorkFilter)) {
    return {};
  }

  const label =
    category === "all"
      ? "All Projects"
      : category === "web-uiux"
        ? "Web & Systems Work"
        : "Mobile Work";

  const description =
    category === "all"
      ? `Selected software engineering, web, mobile, and networking projects by ${SITE_CONFIG.name}.`
      : category === "web-uiux"
        ? `Full-stack web applications and enterprise networking architectures by ${SITE_CONFIG.name}.`
        : `React Native & Expo offline-first mobile applications by ${SITE_CONFIG.name}.`;

  return {
    title: label,
    description,
    alternates: {
      canonical: `/work/${category}`,
    },
    openGraph: {
      title: `${label} | ${SITE_CONFIG.name}`,
      description,
      url: `/work/${category}`,
    },
  };
}

export default function WorkCategoryPage({ params }: PageProps) {
  const { category } = params;

  if (!validFilters.includes(category as WorkFilter)) {
    notFound();
  }

  const activeCategory = category as WorkFilter;
  const filteredProjects =
    activeCategory === "all"
      ? projects
      : activeCategory === "web-uiux"
        ? [
            ...projects.filter((project) => project.category === "website"),
            ...projects.filter((project) => project.category === "ui-ux"),
          ]
        : projects.filter((project) => project.category === activeCategory);

  return (
    <WorkCategoryPageClient
      activeCategory={activeCategory}
      projects={filteredProjects}
    />
  );
}
