"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Download, Globe, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { socialLinks } from "@/lib/socialLinks";
import { useLanguage } from "@/context/LanguageContext";
import avatarImg from "../images/mifotoringh.jpg";

export default function Navbar() {
  const { lang, toggleLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMobileResumeOpen, setIsMobileResumeOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<HTMLDivElement>(null);

  const navText = {
    en: {
      homeAria: "Yoverth Preciado home",
      statusFull: "Open to Opportunities",
      statusShort: "Open to work",
      work: "WORK",
      resume: "RESUME",
      resumeToggleAria: "Toggle resume download options",
      about: "ABOUT",
      contact: "CONTACT",
      downloadPdf: "Download PDF",
      downloadAtsPdf: "PDF (ATS Friendly)",
      downloadDocx: "Download DOCX",
      langAria: "Switch language to Spanish",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
    },
    es: {
      homeAria: "Inicio de Yoverth Preciado",
      statusFull: "Disponible para proyectos",
      statusShort: "Disponible",
      work: "PROYECTOS",
      resume: "CV",
      resumeToggleAria: "Mostrar opciones de descarga de CV",
      about: "SOBRE MÍ",
      contact: "CONTACTO",
      downloadPdf: "Descargar PDF",
      downloadAtsPdf: "PDF (Formato ATS)",
      downloadDocx: "Descargar DOCX",
      langAria: "Cambiar idioma a inglés",
      openMenuAria: "Abrir menú de navegación",
      closeMenuAria: "Cerrar menú de navegación",
    },
  }[lang];

  const navLinks = [
    { label: navText.work, href: "/work/all" },
    { label: navText.about, href: "/about" },
    { label: navText.contact, href: "/contact" },
  ];

  const resumeDownloads = [
    { label: navText.downloadPdf, href: "/resumen.pdf", download: "Yoverth_Preciado_CV.pdf" },
    { label: navText.downloadAtsPdf, href: "/resumen-ats.pdf", download: "Yoverth_Preciado_CV_ATS.pdf" },
    { label: navText.downloadDocx, href: "/resumen.docx", download: "Yoverth_Preciado_CV.docx" },
  ];

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isResumeOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (resumeRef.current && !resumeRef.current.contains(event.target as Node)) {
        setIsResumeOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isResumeOpen]);

  return (
    <nav
      ref={menuRef}
      aria-label="Primary navigation"
      className="relative sticky top-0 z-40 w-full h-[80px] sm:h-[88px] bg-bg border-b border-border flex justify-between items-center px-4 sm:px-6 md:px-16"
    >
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Link
          href="/"
          aria-label={navText.homeAria}
          className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentUx focus-visible:outline-offset-4 rounded-full"
        >
          <Image
            src={avatarImg}
            alt="Yoverth Preciado"
            width={46}
            height={46}
            priority
            className="h-[42px] w-[42px] sm:h-[46px] sm:w-[46px] rounded-full border border-ink/20 object-cover object-center"
          />
        </Link>
        <Link
          href="/"
          className="truncate font-display font-semibold text-[15px] tracking-[0.04em] uppercase text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentUx focus-visible:outline-offset-4 rounded"
        >
          YOVERTH PRECIADO
        </Link>
        <span className="inline-flex max-[360px]:hidden items-center gap-2 rounded-full border border-border px-2 py-1.5 font-body text-[11px] font-medium tracking-[0.06em] text-muted whitespace-nowrap sm:px-3">
          <span className="status-dot h-[8px] w-[8px] rounded-full bg-emerald-400" aria-hidden="true" />
          <span className="hidden sm:inline">{navText.statusFull}</span>
          <span className="sm:hidden">{navText.statusShort}</span>
        </span>
      </div>

      <div className="hidden lg:flex items-center gap-8 font-body text-sm font-medium text-muted">
        <div ref={resumeRef} className="relative flex items-center gap-0.5">
          <a
            href="/resumen.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentUx focus-visible:outline-offset-4 rounded"
          >
            {navText.resume}
          </a>
          <button
            type="button"
            aria-label={navText.resumeToggleAria}
            aria-expanded={isResumeOpen}
            onClick={() => setIsResumeOpen((open) => !open)}
            className="text-muted hover:text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentUx focus-visible:outline-offset-2 rounded"
          >
            <ChevronDown
              size={16}
              strokeWidth={1.8}
              aria-hidden="true"
              className={`transition-transform duration-150 ${isResumeOpen ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence>
            {isResumeOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-[calc(100%+10px)] w-48 rounded-xl border border-border bg-surface p-2 shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
              >
                {resumeDownloads.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    download={item.download}
                    onClick={() => setIsResumeOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-muted transition-colors hover:bg-border/50 hover:text-ink"
                  >
                    <Download size={15} strokeWidth={1.8} aria-hidden="true" />
                    {item.label}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="hover:text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentUx focus-visible:outline-offset-4 rounded"
          >
            {link.label}
          </Link>
        ))}

        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={navText.langAria}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink hover:border-ink/40 transition-colors"
        >
          <Globe size={14} className="text-emerald-400" aria-hidden="true" />
          <span>{lang === "en" ? "EN" : "ES"}</span>
          <span className="text-muted/60" aria-hidden="true">/</span>
          <span className="text-muted">{lang === "en" ? "ES" : "EN"}</span>
        </button>
      </div>

      {/* Mobile controls */}
      <div className="flex items-center gap-2 lg:hidden">
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={navText.langAria}
          className="inline-flex items-center gap-1 rounded-full border border-border bg-surface/60 px-2.5 py-1 text-xs font-semibold uppercase text-ink"
        >
          <Globe size={13} className="text-emerald-400" aria-hidden="true" />
          <span>{lang.toUpperCase()}</span>
        </button>

        <button
          type="button"
          aria-label={isMenuOpen ? navText.closeMenuAria : navText.openMenuAria}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="rounded p-2 text-muted transition-colors hover:text-ink"
        >
          {isMenuOpen ? <X size={24} strokeWidth={1.8} aria-hidden="true" /> : <Menu size={24} strokeWidth={1.8} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-4 right-4 top-[calc(100%+8px)] rounded-xl border border-border bg-surface p-5 shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:left-auto sm:right-6 sm:w-80"
          >
            <div className="flex flex-col gap-4 font-body text-sm font-medium text-muted">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href="/resumen.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink transition-colors"
                  >
                    {navText.resume}
                  </a>
                  <button
                    type="button"
                    aria-label={navText.resumeToggleAria}
                    aria-expanded={isMobileResumeOpen}
                    onClick={() => setIsMobileResumeOpen((open) => !open)}
                    className="text-muted hover:text-ink transition-colors p-1 rounded"
                  >
                    <ChevronDown
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className={`transition-transform duration-150 ${isMobileResumeOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
                <AnimatePresence>
                  {isMobileResumeOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="mt-3 flex flex-col gap-1 rounded-lg border border-border bg-bg/60 p-2"
                    >
                      {resumeDownloads.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          download={item.download}
                          onClick={() => {
                            setIsMobileResumeOpen(false);
                            setIsMenuOpen(false);
                          }}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-muted transition-colors hover:bg-border/50 hover:text-ink"
                        >
                          <Download size={15} strokeWidth={1.8} aria-hidden="true" />
                          {item.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-ink transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="my-5 h-px bg-border" />
            <div className="flex flex-wrap items-center gap-5">
              {socialLinks.map(({ href, label, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  onClick={() => setIsMenuOpen(false)}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-muted transition-colors hover:text-ink"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
