"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutClient() {
  const { lang } = useLanguage();

  const content = {
    en: {
      pageTitle: "About Me",
      bio1: "Hi! I'm Yoverth, a Systems Engineering student and software developer passionate about technology, programming, and building real digital solutions.",
      bio2: "I focus on full-stack software development, web and mobile applications, and reliable data-driven architectures. I have worked on projects with React, Next.js, Angular, Java, JavaScript, TypeScript, Node.js, Express, PostgreSQL, and React Native—spanning frontend interfaces, backend APIs, relational databases, Ethernet networking, and Software Engineering principles.",
      bio3: "I am driven by curiosity, continuous learning, and a commitment to refining my craft. I enjoy taking on technical challenges, experimenting with new architectures, and turning ideas into maintainable products.",
      bio4: "My goal is to keep growing as a software engineer, gain hands-on industry experience, and build fast, accessible, and impactful tools for users and businesses.",
      bio5: "Always learning, building, and improving.",
      stackTitle: "Tech Stack & Areas of Expertise",
      frontendTitle: "Frontend & Web",
      frontendDesc: "Next.js, React, Angular, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS",
      mobileTitle: "Mobile Development",
      mobileDesc: "React Native, Expo, Flutter, Dart, Offline-First Architectures",
      backendTitle: "Backend & Logic",
      backendDesc: "Node.js, Express, Python, Java, RESTful APIs, Software Architecture",
      dbTitle: "Databases & Cloud",
      dbDesc: "PostgreSQL, SQL Server, Supabase, Firebase, Filess.io, XAMPP",
      networkTitle: "Networking, Infrastructure & Telecommunications",
      networkDesc:
        "Cisco Packet Tracer, Ethernet Cabling & Networks, Dynamic/Static Routing, IPv4/VLSM Addressing, TCP/IP, Connectivity Diagnostics",
      ctaWork: "Explore Projects",
      ctaContact: "Get in Touch",
    },
    es: {
      pageTitle: "Sobre mí",
      bio1: "¡Hola! Soy Yoverth, estudiante de Ingeniería de Sistemas y desarrollador de software apasionado por la tecnología, la programación y la creación de soluciones digitales reales.",
      bio2: "Me enfoco en el desarrollo de software full-stack, la construcción de aplicaciones web y móviles, y el diseño de sistemas confiables respaldados por datos. He trabajado en proyectos usando React, Next.js, Angular, Java, JavaScript, TypeScript, Node.js, Express, PostgreSQL y React Native, abarcando interfaces frontend, APIs backend, bases de datos relacionales, redes Ethernet y principios de Ingeniería de Software.",
      bio3: "Me caracterizo por mi curiosidad, mis ganas de aprender y mi compromiso con mejorar continuamente mis habilidades. Disfruto enfrentar nuevos retos técnicos, explorar distintas arquitecturas y transformar ideas en proyectos funcionales.",
      bio4: "Mi objetivo es seguir creciendo como ingeniero de software, sumar experiencia profesional y construir soluciones innovadoras, eficientes y accesibles que aporten valor real.",
      bio5: "Siempre aprendiendo, construyendo y mejorando.",
      stackTitle: "Stack Tecnológico & Áreas de Especialidad",
      frontendTitle: "Frontend & Web",
      frontendDesc: "Next.js, React, Angular, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS",
      mobileTitle: "Desarrollo Móvil",
      mobileDesc: "React Native, Expo, Flutter, Dart, Arquitecturas Offline-First",
      backendTitle: "Backend & Lógica",
      backendDesc: "Node.js, Express, Python, Java, APIs RESTful, Arquitectura de Software",
      dbTitle: "Bases de Datos & Cloud",
      dbDesc: "PostgreSQL, SQL Server, Supabase, Firebase, Filess.io, XAMPP",
      networkTitle: "Redes, Infraestructura & Telecomunicaciones",
      networkDesc:
        "Cisco Packet Tracer, Cableado y Redes Ethernet, Enrutamiento Dinámico/Estático, Direccionamiento IPv4/VLSM, TCP/IP, Diagnóstico de Conectividad",
      ctaWork: "Ver Proyectos",
      ctaContact: "Hablemos",
    },
  }[lang];

  return (
    <main className="min-h-screen bg-bg text-ink px-6 md:px-16 py-10 md:py-14">
      <div className="max-w-[1000px] mx-auto">
        <section className="mb-14 md:mb-20">
          <h1 className="font-display text-[clamp(36px,6vw,72px)] font-bold leading-[0.95] uppercase mb-8">
            {content.pageTitle}
          </h1>
          <div className="space-y-5 font-body text-[15px] md:text-[16px] leading-relaxed text-muted max-w-[800px]">
            <p className="text-ink font-medium text-[16px] md:text-[18px]">
              {content.bio1}
            </p>
            <p>{content.bio2}</p>
            <p>{content.bio3}</p>
            <p>{content.bio4}</p>
            <p className="italic text-ink/80 pt-2">{content.bio5}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/work/all"
              className="inline-flex items-center gap-2 rounded-full border border-accentDev/60 px-5 py-2.5 font-body text-[12px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-accentDev hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentDev focus-visible:outline-offset-4"
            >
              {content.ctaWork} &rarr;
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-body text-[12px] font-medium uppercase tracking-[0.1em] text-muted transition-colors hover:border-accentUx/60 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentUx focus-visible:outline-offset-4"
            >
              {content.ctaContact}
            </Link>
          </div>
        </section>

        <section className="pt-10 border-t border-border">
          <h2 className="font-display text-xl md:text-2xl font-bold uppercase tracking-wider text-ink mb-8">
            {content.stackTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-sm font-body">
            <div className="p-5 rounded-xl border border-border bg-surface/50 hover:border-accentUx/40 transition-colors">
              <span className="block font-bold tracking-wide text-ink mb-2.5 text-base">
                {content.frontendTitle}
              </span>
              <p className="text-muted leading-relaxed">{content.frontendDesc}</p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-surface/50 hover:border-accentDev/40 transition-colors">
              <span className="block font-bold tracking-wide text-ink mb-2.5 text-base">
                {content.mobileTitle}
              </span>
              <p className="text-muted leading-relaxed">{content.mobileDesc}</p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-surface/50 hover:border-accentDev/40 transition-colors">
              <span className="block font-bold tracking-wide text-ink mb-2.5 text-base">
                {content.backendTitle}
              </span>
              <p className="text-muted leading-relaxed">{content.backendDesc}</p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-surface/50 hover:border-emerald-400/40 transition-colors">
              <span className="block font-bold tracking-wide text-ink mb-2.5 text-base">
                {content.dbTitle}
              </span>
              <p className="text-muted leading-relaxed">{content.dbDesc}</p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-surface/50 sm:col-span-2 lg:col-span-2 hover:border-blue-400/40 transition-colors">
              <span className="block font-bold tracking-wide text-ink mb-2.5 text-base">
                {content.networkTitle}
              </span>
              <p className="text-muted leading-relaxed">{content.networkDesc}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
