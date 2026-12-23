import type { Metadata } from "next";
import Link from "next/link";
import EntryList from "@/components/EntryList";
import ExternalLink from "@/components/ExternalLink";
import Section from "@/components/Section";
import SkillList from "@/components/SkillList";
import { cvPdfPath, education, experience, languages, profile } from "@/data/profile";
import { cvProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Currículum de Rufino Ratti, desarrollador full stack y estudiante de Gestión de Tecnología de la Información en UADE.",
  alternates: { canonical: "/cv" },
  robots: { index: false, follow: true },
};

export default function CurriculumPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <header className="pb-12 pt-12 sm:pt-20">
        <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-xl text-muted">{profile.role}</p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
          <li>{profile.location}</li>
          <li>
            <a href={`mailto:${profile.email}`} className="text-link">
              {profile.email}
            </a>
          </li>
          <li>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          </li>
          <li>
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
          </li>
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href={cvPdfPath} download className="button-primary">
            Descargar PDF
          </a>
          <ExternalLink href={cvPdfPath} className="text-link py-2">
            Abrir PDF
          </ExternalLink>
        </div>
      </header>

      <Section id="perfil" title="Perfil">
        <p className="max-w-[65ch] leading-relaxed">{profile.summary}</p>
      </Section>
      <Section id="experiencia" title="Experiencia">
        <EntryList entries={experience} />
      </Section>
      <Section id="proyectos" title="Proyectos">
        <ul className="space-y-7">
          {cvProjects.map((project) => (
            <li key={project.slug}>
              <h3 className="text-lg font-medium tracking-tight">
                <Link href={`/proyectos/${project.slug}`} className="text-link">
                  {project.name}
                </Link>
              </h3>
              <p className="mt-1 text-muted">{project.role}</p>
              <p className="mt-2 max-w-[65ch] leading-relaxed">{project.cvSummary}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="formacion" title="Formación">
        <EntryList entries={education} />
      </Section>
      <Section id="tecnologias" title="Tecnologías">
        <SkillList />
      </Section>
      <Section id="idiomas" title="Idiomas">
        <ul className="space-y-2">
          {languages.map((language) => (
            <li key={language.name}>
              {language.name}: {language.level}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
