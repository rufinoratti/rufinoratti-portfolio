import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { profile, siteUrl } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const title = `${profile.name} | ${profile.role}`;
const description =
  "Portfolio de Rufino Ratti, desarrollador full stack. Proyectos web, experiencia, CV y contacto.";

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: profile.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${bricolage.variable}`}
    >
      <body className="font-sans antialiased">
        <a
          href="#contenido-principal"
          className="sr-only z-[70] rounded-full bg-ink px-4 py-2 text-sm font-medium text-surface focus:not-sr-only focus:fixed focus:left-5 focus:top-3"
        >
          Ir al contenido principal
        </a>
        <Header />
        <main id="contenido-principal" className="mx-auto max-w-6xl px-5 sm:px-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
