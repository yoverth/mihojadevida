import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SocialRail from "@/components/SocialRail";
import CustomCursor from "@/components/CustomCursor";
import { LanguageProvider } from "@/context/LanguageContext";
import { SITE_CONFIG, SITE_URL } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.name} | Software Engineer`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.defaultDescription,
  keywords: [
    "Yoverth Preciado",
    "Software Engineer",
    "Systems Engineering",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "React Native",
    "PostgreSQL",
    "Portfolio",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.githubUrl }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_CO"],
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Software Engineer`,
    description: SITE_CONFIG.defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Software Engineer`,
    description: SITE_CONFIG.defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg text-ink font-body antialiased min-h-screen">
        <LanguageProvider>
          <Navbar />
          <SocialRail />
          <CustomCursor />
          {children}
          <Footer />
          <Analytics />
          <div
            aria-hidden="true"
            className="grain-overlay pointer-events-none fixed inset-0 z-[60]"
          />
        </LanguageProvider>
      </body>
    </html>
  );
}
