import {
  ArrowUpRight,
  Briefcase,
  Download,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ExternalLink from "@/components/ExternalLink";
import PageTransition from "@/components/PageTransition";
import Section from "@/components/Section";
import Skills from "@/components/Skills";
import SocialLinks from "@/components/SocialLinks";
import Timeline from "@/components/Timeline";
import { cvPdfPath, education, experience, languages, profile } from "@/data/profile";
import { cvProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Currículum de Rufino Ratti, desarrollador full stack y estudiante de Gestión de Tecnología de la Información en UADE.",
  alternates: { canonical: "/cv" },
  openGraph: {
    type: "profile",
    locale: "es_AR",
    url: "/cv",
    siteName: profile.name,
    title: `CV | ${profile.name}`,
    description: profile.summary,
    images: ["/opengraph-image"],
  },
  robots: { index: false, follow: true },
};

export default function CurriculumPage() {
  return (
    <PageTransition>
      <header className="mt-8 rounded-[2rem] bg-brand px-6 py-12 sm:mt-10 sm:rounded-[2.5rem] sm:px-14 sm:py-16">
        <h1 className="text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 font-display text-2xl font-medium tracking-tight">
          {profile.role}
        </p>
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed">{profile.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
          <li className="flex items-center gap-2">
            <MapPin aria-hidden="true" className="size-4.5" />
            {profile.location}
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 underline-offset-4 hover:underline focus-visible:outline-ink"
            >
              <Mail aria-hidden="true" className="size-4.5" />
              {profile.email}
            </a>
          </li>
        </ul>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={cvPdfPath}
            download
            className="button group bg-ink text-surface hover:bg-surface hover:text-ink focus-visible:outline-ink"
          >
            <Download aria-hidden="true" className="group-hover:translate-y-0.5" />
            Descargar PDF
          </a>
          <ExternalLink
            href={cvPdfPath}
            className="button border-[1.5px] border-ink/35 hover:border-ink focus-visible:outline-ink"
          >
            Abrir PDF
            <ArrowUpRight aria-hidden="true" />
          </ExternalLink>
        </div>
      </header>

      <div className="mt-20 space-y-20 sm:mt-28 sm:space-y-28">
        <Section id="experiencia" title="Experiencia">
          <Timeline entries={experience} icon={Briefcase} />
        </Section>
        <Section id="proyectos" title="Proyectos">
          <ul className="grid gap-5 md:grid-cols-2">
            {cvProjects.map(({ slug, name, role, cvSummary, tone }) => (
              <li
                key={slug}
                style={{ backgroundColor: tone.background, color: tone.foreground }}
                className="group relative rounded-[2rem] p-7"
              >
                <h3 className="flex items-center justify-between text-2xl font-bold tracking-tight">
                  <Link
                    href={`/proyectos/${slug}`}
                    transitionTypes={["nav-forward"]}
                    className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-[2rem] focus-visible:after:outline-2 focus-visible:after:-outline-offset-6 focus-visible:after:outline-current"
                  >
                    {name}
                  </Link>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-6 transition-[rotate] duration-500 ease-out-expo group-hover:rotate-45"
                  />
                </h3>
                <p style={{ color: tone.muted }} className="mt-1">
                  {role}
                </p>
                <p className="mt-4 leading-relaxed">{cvSummary}</p>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="formacion" title="Formación">
          <Timeline entries={education} icon={GraduationCap} />
        </Section>
        <section
          aria-labelledby="tecnologias"
          className="reveal rounded-[2rem] bg-tint px-6 py-12 sm:rounded-[2.5rem] sm:px-14 sm:py-16"
        >
          <h2
            id="tecnologias"
            className="mb-10 text-4xl font-bold tracking-[-0.03em] sm:text-5xl"
          >
            Tecnologías
          </h2>
          <Skills />
        </section>
        <Section id="idiomas" title="Idiomas">
          <dl className="flex flex-wrap gap-x-14 gap-y-5">
            {languages.map((language) => (
              <div key={language.name}>
                <dt className="font-display text-2xl font-semibold tracking-tight">
                  {language.name}
                </dt>
                <dd className="mt-1 text-muted">{language.level}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <div className="flex flex-wrap gap-3">
          <SocialLinks />
        </div>
      </div>
    </PageTransition>
  );
}
