"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFoundClient() {
  const { lang } = useLanguage();

  const copy = {
    en: {
      eyebrow: "404 — Not Found",
      title: "This page doesn't exist.",
      description:
        "The link you followed may be outdated or the route was moved. Head back home or explore my projects.",
      homeBtn: "Back to Home",
      workBtn: "View Projects",
    },
    es: {
      eyebrow: "404 — Página no encontrada",
      title: "Esta página no existe.",
      description:
        "El enlace que seguiste puede estar desactualizado o la ruta fue movida. Vuelve al inicio o explora mis proyectos.",
      homeBtn: "Volver al Inicio",
      workBtn: "Ver Proyectos",
    },
  }[lang];

  return (
    <main className="min-h-[75vh] bg-bg text-ink px-6 md:px-16 py-20 flex items-center justify-center">
      <div className="max-w-xl w-full text-center">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-accentDev mb-4">
          {copy.eyebrow}
        </p>
        <h1 className="font-display text-[clamp(32px,6vw,64px)] font-bold leading-[0.98] uppercase mb-5">
          {copy.title}
        </h1>
        <p className="font-body text-[15px] leading-relaxed text-muted mb-8">
          {copy.description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-accentDev/60 px-6 py-2.5 font-body text-[12px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-accentDev hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentDev focus-visible:outline-offset-4"
          >
            {copy.homeBtn}
          </Link>
          <Link
            href="/work/all"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 font-body text-[12px] font-medium uppercase tracking-[0.1em] text-muted transition-colors hover:border-accentUx/60 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentUx focus-visible:outline-offset-4"
          >
            {copy.workBtn} &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
