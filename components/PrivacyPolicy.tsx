"use client";

import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/lib/site";

interface PolicySection {
  heading: string;
  body: string[];
  list?: string[];
  showContact?: boolean;
}

const CONTENT: Record<
  "en" | "es",
  {
    title: string;
    updated: string;
    contactLabel: string;
    sections: PolicySection[];
  }
> = {
  en: {
    title: "Privacy",
    updated: "Last updated: November 26, 2026",
    contactLabel: "Contact:",
    sections: [
      {
        heading: "Overview",
        body: [
          "This is the personal portfolio of Yoverth Preciado. The site does not require user accounts, logins, or tracking profiles to browse projects or download resume documents.",
          "This policy explains the minimal information processed when you use the contact form or browse the site.",
        ],
      },
      {
        heading: "Information you submit through the contact form",
        body: [
          "When you send a message via the Contact page, the form collects only the details you choose to provide:",
        ],
        list: [
          "Your name",
          "Your email address (used solely to reply to your inquiry)",
          "The message content you write",
        ],
      },
      {
        heading: "Email delivery & analytics",
        body: [
          "Contact form submissions are validated server-side and delivered directly to my inbox using Resend. Messages are not stored in a public database, sold, or shared with third-party marketers.",
          "The site also uses Vercel Web Analytics to measure aggregate page views and performance without intrusive cross-site advertising cookies.",
        ],
      },
      {
        heading: "Local browser preferences",
        body: [
          "To enhance usability, your browser stores two non-tracking client settings: your selected language (EN/ES) in localStorage and whether the intro animation has already played during your current session in sessionStorage.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "If you have contacted me and would like your email thread deleted, or if you have any questions regarding privacy, reach out directly and I will take care of it.",
        ],
        showContact: true,
      },
    ],
  },
  es: {
    title: "Privacidad",
    updated: "Última actualización: 26 de noviembre de 2026",
    contactLabel: "Contacto:",
    sections: [
      {
        heading: "Resumen",
        body: [
          "Este es el portafolio personal de Yoverth Preciado. El sitio no solicita cuentas de usuario, inicios de sesión ni perfiles de seguimiento para explorar proyectos o descargar el CV.",
          "Esta política describe la información mínima procesada cuando utilizas el formulario de contacto o navegas por el sitio.",
        ],
      },
      {
        heading: "Información enviada mediante el formulario de contacto",
        body: [
          "Cuando envías un mensaje desde la página de Contacto, únicamente se recopilan los datos que tú decides proporcionar:",
        ],
        list: [
          "Tu nombre",
          "Tu correo electrónico (usado exclusivamente para responder tu consulta)",
          "El contenido del mensaje que escribes",
        ],
      },
      {
        heading: "Envío de correos y analítica",
        body: [
          "Los mensajes del formulario se validan en el servidor y se entregan directamente a mi bandeja de entrada mediante Resend. No se almacenan en bases de datos públicas ni se venden o comparten con terceros con fines comerciales.",
          "El sitio también utiliza Vercel Web Analytics para medir visitas y rendimiento de forma agregada sin cookies publicitarias invasivas.",
        ],
      },
      {
        heading: "Preferencias locales del navegador",
        body: [
          "Para mejorar tu experiencia, el navegador guarda dos preferencias locales sin fines de rastreo: el idioma elegido (EN/ES) en localStorage y si la animación de entrada ya se reprodujo durante tu sesión actual en sessionStorage.",
        ],
      },
      {
        heading: "Tus derechos",
        body: [
          "Si me escribiste y deseas que elimine el historial de tu mensaje, o si tienes alguna duda sobre esta política, puedes contactarme directamente.",
        ],
        showContact: true,
      },
    ],
  },
};

export default function PrivacyPolicy() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang];

  return (
    <section className="relative w-full px-6 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-[clamp(2.5rem,7vw,4.5rem)] font-black leading-[0.95] tracking-[-0.03em] uppercase text-ink">
          {copy.title}
        </h1>
        <p className="mt-4 font-body text-sm leading-relaxed text-muted">
          {copy.updated}
        </p>

        <div className="mt-12 flex flex-col gap-12">
          {copy.sections.map((section) => (
            <div key={section.heading} className="border-t border-border pt-10">
              <h2 className="font-display text-xl md:text-2xl font-bold tracking-[-0.01em] text-ink">
                {section.heading}
              </h2>
              {section.body.length > 0 && (
                <div className="mt-4 flex flex-col gap-4">
                  {section.body.map((text, j) => (
                    <p
                      key={j}
                      className="font-body text-sm md:text-[15px] leading-relaxed text-muted"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              )}
              {section.list && (
                <ul className="mt-4 flex flex-col gap-2.5">
                  {section.list.map((item, j) => (
                    <li
                      key={j}
                      className="font-body text-sm md:text-[15px] leading-relaxed text-muted"
                    >
                      <span aria-hidden="true" className="text-accentUx">
                        &mdash;&nbsp;
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {section.showContact && (
                <p className="mt-4 font-body text-sm md:text-[15px] leading-relaxed text-muted">
                  {copy.contactLabel}{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-accentUx hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentUx focus-visible:outline-offset-2 rounded"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
