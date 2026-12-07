"use client";

import Link from "next/link";
import Portrait from "./Portrait";
import { useHoverSide } from "@/lib/useHoverSide";
import { useIsMobile } from "@/lib/useIsMobile";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { lang } = useLanguage();
  const blend = useHoverSide();
  const isMobile = useIsMobile();

  const uxT = blend / 100;
  const devT = 1 - blend / 100;

  const uxOpacity = isMobile ? 1 : 1 - uxT * 0.6;
  const devOpacity = isMobile ? 1 : 1 - devT * 0.6;

  const uxScale = isMobile ? 1 : 1 + devT * 0.05;
  const devScale = isMobile ? 1 : 1 + uxT * 0.05;

  const mixInkMuted = (t: number) => {
    const ink = [245, 247, 250];
    const muted = [148, 163, 184];
    const [r, g, b] = ink.map((v, i) => Math.round(v + (muted[i] - v) * t));
    return `rgb(${r}, ${g}, ${b})`;
  };

  const uxColor = isMobile ? "var(--ink)" : mixInkMuted(uxT);
  const devColor = isMobile ? "var(--ink)" : mixInkMuted(devT);

  const hoverTransition = isMobile
    ? undefined
    : "opacity 150ms linear, color 150ms linear";
  const fadeTransition = isMobile ? undefined : "opacity 150ms linear";

  const copy = {
    en: {
      srTitle: "Yoverth Preciado — Software Engineer & Systems Engineering Student",
      leftTitleLine1: "FULL STACK & WEB",
      leftTitleLine2: "DEVELOPER",
      leftDesc:
        "I build modern web applications, efficient interfaces, and clean architectures focused on performance and scalability.",
      rightTitleLine1: "MOBILE &",
      rightTitleLine2: "SOFTWARE ENG.",
      rightDesc:
        "Mobile application development and software solutions focused on databases, networking, and continuous integration.",
      cta: "PROJECTS",
    },
    es: {
      srTitle: "Yoverth Preciado — Ingeniero de Software en formación y Estudiante de Ingeniería de Sistemas",
      leftTitleLine1: "DESARROLLADOR",
      leftTitleLine2: "FULL STACK & WEB",
      leftDesc:
        "Construyo aplicaciones web modernas, interfaces eficientes y arquitecturas limpias orientadas al rendimiento y la escalabilidad.",
      rightTitleLine1: "MÓVIL & ING.",
      rightTitleLine2: "DE SOFTWARE",
      rightDesc:
        "Desarrollo de aplicaciones móviles y soluciones de software con foco en bases de datos, redes e integración continua.",
      cta: "PROYECTOS",
    },
  }[lang];

  return (
    <section className="relative w-full px-6 py-8 md:py-8">
      <h1 className="sr-only">{copy.srTitle}</h1>

      {/* Edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(2, 6, 23, 0.4) 100%)",
        }}
      />

      {/* Responsive layout: stacked cleanly on mobile, 3-column split-portrait on md+ */}
      <div className="relative grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-7 md:gap-4 lg:gap-8 xl:gap-10 items-center justify-items-center max-w-[1700px] mx-auto">
        {/* LEFT: Full Stack & Web */}
        <Link
          href="/work/web-uiux"
          className="order-2 md:order-1 min-w-0 max-w-full text-center md:text-right md:pr-2 xl:pr-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentUx focus-visible:outline-offset-4 rounded"
        >
          <h2
            className="font-display text-[clamp(1.6rem,4vw,4.5rem)] font-black leading-[0.88] tracking-[-0.03em] lg:tracking-[-0.02em] uppercase will-change-transform"
            style={{
              opacity: uxOpacity,
              color: uxColor,
              transform: `scale(${uxScale})`,
              transformOrigin: "right center",
              transition: hoverTransition,
            }}
          >
            <div>{copy.leftTitleLine1}</div>
            <div>{copy.leftTitleLine2}</div>
          </h2>
          <p
            className="mt-3 md:mt-5 mx-auto md:mx-0 md:ml-auto max-w-[320px] font-body text-[14px] md:text-[clamp(14px,1.6vw,17px)] leading-relaxed text-muted"
            style={{ opacity: uxOpacity, transition: fadeTransition }}
          >
            {copy.leftDesc}
          </p>
        </Link>

        {/* CENTER: Split Portrait */}
        <div className="order-1 md:order-2 relative z-10 min-w-0 w-full flex justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[130%] blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 32% 42%, rgba(167, 139, 250, 0.11), transparent 55%), radial-gradient(circle at 68% 58%, rgba(56, 189, 248, 0.11), transparent 55%)",
            }}
          />
          <div className="relative w-full flex justify-center">
            <Portrait blend={isMobile ? 50 : blend} isMobile={isMobile} />
          </div>
        </div>

        {/* RIGHT: Mobile & Software Eng */}
        <div className="order-3 min-w-0 flex flex-col items-center md:items-start md:pl-2 xl:pl-4">
          <Link
            href="/work/mobile"
            className="text-center md:text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentDev focus-visible:outline-offset-4 rounded"
          >
            <h2
              className="font-display text-[clamp(1.6rem,4vw,4.5rem)] font-black leading-[0.88] tracking-[-0.03em] lg:tracking-[-0.02em] uppercase will-change-transform"
              style={{
                opacity: devOpacity,
                color: devColor,
                transform: `scale(${devScale})`,
                transformOrigin: "left center",
                transition: hoverTransition,
              }}
            >
              <div>{copy.rightTitleLine1}</div>
              <div>{copy.rightTitleLine2}</div>
            </h2>
            <p
              className="mt-3 md:mt-5 mx-auto md:mx-0 max-w-[320px] font-body text-[14px] md:text-[clamp(14px,1.6vw,17px)] leading-relaxed text-muted"
              style={{ opacity: devOpacity, transition: fadeTransition }}
            >
              {copy.rightDesc}
            </p>
          </Link>
          <Link
            href="/work/all"
            className="group mt-6 md:mt-7 inline-flex items-center gap-2 font-body text-[12px] font-medium tracking-[0.1em] uppercase text-ink border border-accentDev/60 rounded-full px-5 py-2.5 transition-colors hover:bg-accentDev hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentDev focus-visible:outline-offset-4"
          >
            <span>{copy.cta}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
