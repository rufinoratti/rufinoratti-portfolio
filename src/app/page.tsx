import Image from "next/image";
import Link from "next/link";
import EntryList from "@/components/EntryList";
import ExternalLink from "@/components/ExternalLink";
import FeaturedProjects from "@/components/FeaturedProjects";
import OtherProjects from "@/components/OtherProjects";
import Section from "@/components/Section";
import SkillList from "@/components/SkillList";
import { education, experience, profile, siteUrl } from "@/data/profile";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  jobTitle: profile.role,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidad Argentina de la Empresa",
  },
  sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
  return (
    <>
      <section className="grid items-end gap-x-16 gap-y-10 py-14 sm:py-24 md:grid-cols-[minmax(0,1fr)_14rem]">
        <div>
          <h1 className="text-5xl font-semibold tracking-[-0.045em] sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-[34ch] text-2xl leading-snug tracking-tight text-balance sm:text-3xl sm:leading-snug">
            Desarrollador full stack. Construyo aplicaciones web de punta a punta.
          </p>
          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted">
            Hoy trabajo en el frontend y backend de Nomatalk. También fundé
            PassNow, una ticketera online, y estudio Gestión de Tecnología de la
            Información en UADE.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/#proyectos" className="button-primary">
              Ver proyectos
            </Link>
            <Link href="/cv" className="text-link py-2">
              Ver CV
            </Link>
            <ExternalLink href={profile.github} className="text-link py-2">
              GitHub
            </ExternalLink>
            <ExternalLink href={profile.linkedin} className="text-link py-2">
              LinkedIn
            </ExternalLink>
          </div>
        </div>
        <Image
          src="/rufino-ratti.webp"
          alt="Retrato de Rufino Ratti"
          width={640}
          height={800}
          loading="eager"
          sizes="224px"
          className="hidden w-full rounded-md md:block"
        />
      </section>

      <section aria-labelledby="proyectos" className="border-t border-border py-12 sm:py-16">
        <h2 id="proyectos" className="mb-10 text-xl font-semibold tracking-tight">
          Proyectos
        </h2>
        <FeaturedProjects />
        <h3 className="mb-5 mt-20 text-lg font-medium tracking-tight sm:mt-28">
          Otros trabajos
        </h3>
        <OtherProjects />
      </section>

      <Section id="experiencia" title="Experiencia">
        <EntryList entries={experience} />
      </Section>
      <Section id="tecnologias" title="Tecnologías">
        <SkillList />
      </Section>
      <Section id="formacion" title="Formación">
        <EntryList entries={education} />
      </Section>
      <Section id="contacto" title="Contacto">
        <p className="max-w-[45ch] text-lg leading-relaxed">
          Estoy disponible para nuevas oportunidades y proyectos freelance.
        </p>
        <p className="mt-6">
          <a
            href={`mailto:${profile.email}`}
            className="text-link text-xl font-medium tracking-tight break-words sm:text-3xl"
          >
            {profile.email}
          </a>
        </p>
      </Section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
