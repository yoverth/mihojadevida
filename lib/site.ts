const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://yoverth-portfolio.vercel.app";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "Yoverth Preciado",
  shortName: "YP",
  roleEn: "Software Engineer & Systems Engineering Student",
  roleEs: "Ingeniero de Software en formación — Web, Móvil, Bases de Datos y Redes",
  email: "yoverpreciado23@gmail.com",
  githubUrl: "https://github.com/yoverth",
  // Pendiente confirmar si el slug público de LinkedIn es distinto
  linkedinUrl: "https://www.linkedin.com/in/yoverth-preciado/",
  defaultDescription:
    "Software Engineer & Systems Engineering Student building full-stack web applications, mobile apps with React Native, relational databases, and network architectures.",
} as const;
