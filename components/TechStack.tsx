"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiFlutter,
  SiDart,
  SiOpenjdk,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiSupabase,
  SiFirebase,
  SiXampp,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiGit,
  SiGithub,
} from "react-icons/si";
import type { IconType } from "react-icons";
import {
  Smartphone,
  Server,
  Database,
  Globe,
  CodeXml,
  Wrench,
  Network,
  type LucideIcon,
} from "lucide-react";

type TechIcon = IconType | LucideIcon;

interface Tech {
  label: string;
  icon: TechIcon;
}

interface Category {
  labelEn: string;
  labelEs: string;
  icon: LucideIcon;
  items: Tech[];
}

const categories: Category[] = [
  {
    labelEn: "Web & Frontend",
    labelEs: "Desarrollo Web & Frontend",
    icon: Globe,
    items: [
      { label: "Next.js", icon: SiNextdotjs },
      { label: "Angular", icon: SiAngular },
      { label: "TypeScript", icon: SiTypescript },
      { label: "JavaScript", icon: SiJavascript },
      { label: "HTML5", icon: SiHtml5 },
      { label: "CSS3", icon: SiCss },
    ],
  },
  {
    labelEn: "Mobile Development",
    labelEs: "Desarrollo Móvil",
    icon: Smartphone,
    items: [
      { label: "React Native", icon: SiReact },
      { label: "Flutter", icon: SiFlutter },
      { label: "Dart", icon: SiDart },
    ],
  },
  {
    labelEn: "Backend & APIs",
    labelEs: "Backend & APIs",
    icon: Server,
    items: [
      { label: "Node.js", icon: SiNodedotjs },
      { label: "Express", icon: SiExpress },
      { label: "REST APIs", icon: Network },
      { label: "XAMPP", icon: SiXampp },
    ],
  },
  {
    labelEn: "Databases & Cloud",
    labelEs: "Bases de Datos & Cloud",
    icon: Database,
    items: [
      { label: "PostgreSQL", icon: SiPostgresql },
      { label: "SQL Server", icon: Database },
      { label: "Supabase", icon: SiSupabase },
      { label: "Firebase", icon: SiFirebase },
      { label: "Filess.io", icon: Server },
    ],
  },
  {
    labelEn: "Programming Languages",
    labelEs: "Lenguajes de Programación",
    icon: CodeXml,
    items: [
      { label: "Java", icon: SiOpenjdk },
      { label: "Python", icon: SiPython },
      { label: "TypeScript", icon: SiTypescript },
      { label: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    labelEn: "Networking & Tools",
    labelEs: "Redes & Herramientas",
    icon: Wrench,
    items: [
      { label: "Ethernet Networks", icon: Network },
      { label: "Cisco / TCP-IP", icon: Server },
      { label: "Git", icon: SiGit },
      { label: "GitHub", icon: SiGithub },
      { label: "VS Code", icon: CodeXml },
    ],
  },
];

const pillClasses =
  "inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-accentUx/60 bg-accentUx/5 px-3 py-1.5 font-body text-[11px] uppercase tracking-[0.08em] text-accentUx transition-colors duration-200 hover:border-accentUx hover:bg-accentUx/15";

export default function TechStack() {
  const { lang } = useLanguage();

  const copy = {
    en: {
      eyebrow: "Toolkit",
      heading: "What I build with.",
    },
    es: {
      eyebrow: "Tecnologías",
      heading: "Con qué construyo.",
    },
  }[lang];

  return (
    <section className="bg-bg px-6 py-12 md:px-16 md:py-16">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-10 md:mb-14">
          <ScrollReveal delay={80} distance={12} duration={400}>
            <p className="mb-3 font-body text-[12px] tracking-[0.12em] uppercase text-muted">
              {copy.eyebrow}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={160} distance={12} duration={400}>
            <h2 className="max-w-[760px] font-display text-[clamp(36px,6vw,72px)] leading-[0.95]">
              {copy.heading}
            </h2>
          </ScrollReveal>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {categories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;
            const categoryTitle =
              lang === "es" ? category.labelEs : category.labelEn;

            return (
              <ScrollReveal
                key={category.labelEn}
                delay={240 + categoryIndex * 80}
                distance={16}
                duration={450}
              >
                <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-accentUx/40 hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
                  <ScrollReveal delay={50} distance={12} duration={400}>
                    <h3 className="mb-5 flex items-center gap-3">
                      <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-accentUx/10 text-accentUx">
                        <CategoryIcon size={18} aria-hidden />
                      </span>
                      <span className="font-display font-bold text-ink">
                        {categoryTitle}
                      </span>
                    </h3>
                  </ScrollReveal>
                  <ScrollReveal
                    delay={90}
                    distance={12}
                    duration={400}
                    className="flex flex-wrap gap-2.5"
                  >
                    {category.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <motion.span
                          key={`${category.labelEn}-${item.label}`}
                          whileHover={{ scale: 1.04 }}
                          className={pillClasses}
                        >
                          <Icon size={15} aria-hidden />
                          {item.label}
                        </motion.span>
                      );
                    })}
                  </ScrollReveal>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}