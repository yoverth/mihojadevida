"use client";

import Link from "next/link";
import type { Project } from "@/lib/projects";
import { useLanguage } from "@/context/LanguageContext";
import ProjectCard from "@/components/work/ProjectCard";
import ScrollReveal from "@/components/ScrollReveal";

type WorkFilter = "all" | "web-uiux" | "mobile";

interface WorkCategoryPageClientProps {
  activeCategory: WorkFilter;
  projects: Project[];
}

function getCategoryLabel(category: WorkFilter, lang: "en" | "es"): string {
  if (lang === "es") {
    if (category === "all") return "Todos los Proyectos";
    if (category === "web-uiux") return "Proyectos Web & Sistemas";
    return "Proyectos Móviles";
  }
  if (category === "all") return "All Work";
  if (category === "web-uiux") return "Web & Systems Work";
  return "Mobile Work";
}

function getCategoryAccent(category: WorkFilter): string {
  if (category === "web-uiux") return "text-accentUx";
  if (category === "mobile") return "text-accentDev";
  return "text-ink";
}

export default function WorkCategoryPageClient({
  activeCategory,
  projects,
}: WorkCategoryPageClientProps) {
  const { lang } = useLanguage();

  const filters: Array<{ key: WorkFilter; label: string }> = [
    { key: "all", label: lang === "es" ? "Todos" : "All" },
    { key: "web-uiux", label: lang === "es" ? "Web & Sistemas" : "Web & Systems" },
    { key: "mobile", label: lang === "es" ? "Móvil" : "Mobile" },
  ];

  const mainHeading =
    activeCategory === "all"
      ? lang === "es"
        ? "Mis Proyectos"
        : "My Work"
      : getCategoryLabel(activeCategory, lang);

  const emptyMessage =
    lang === "es" ? "Más proyectos próximamente." : "More work coming soon.";

  return (
    <main className="min-h-screen bg-bg text-ink px-6 md:px-16 py-10 md:py-14">
      <header className="max-w-[1200px] mx-auto mb-8 md:mb-10">
        <p
          className={`font-body text-[12px] tracking-[0.12em] uppercase mb-3 ${getCategoryAccent(activeCategory)}`}
        >
          {getCategoryLabel(activeCategory, lang)}
        </p>
        <h1 className="font-display text-[clamp(36px,6vw,72px)] leading-[0.95] uppercase">
          {mainHeading}
        </h1>
      </header>

      <nav
        aria-label={lang === "es" ? "Filtrar proyectos por categoría" : "Filter projects by category"}
        className="max-w-[1200px] mx-auto mb-8 md:mb-10 flex flex-wrap gap-3"
      >
        {filters.map((filter) => {
          const isActive = filter.key === activeCategory;
          return (
            <Link
              key={filter.key}
              href={`/work/${filter.key}`}
              aria-current={isActive ? "page" : undefined}
              className={`font-body text-[12px] uppercase tracking-[0.1em] rounded-full px-4 py-2 border transition-colors ${
                isActive
                  ? "border-ink text-ink bg-surface"
                  : "border-border text-muted hover:text-ink hover:border-ink/60"
              }`}
            >
              {filter.label}
            </Link>
          );
        })}
      </nav>

      {projects.length === 0 ? (
        <section className="max-w-[1200px] mx-auto flex min-h-[32vh] items-center justify-center py-16 text-center">
          <p className="font-display text-[clamp(24px,4vw,40px)] text-muted">
            {emptyMessage}
          </p>
        </section>
      ) : (
        <section className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.slug}
              delay={80 + index * 80}
              distance={16}
              duration={450}
              className="h-full"
            >
              <ProjectCard
                project={project}
                priority={index === projects.findIndex((p) => p.coverType !== "video")}
              />
            </ScrollReveal>
          ))}
        </section>
      )}
    </main>
  );
}
