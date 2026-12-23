import { Briefcase, GraduationCap } from "lucide-react";
import Contact from "@/components/Contact";
import FeaturedProjects from "@/components/FeaturedProjects";
import Hero from "@/components/Hero";
import OtherProjects from "@/components/OtherProjects";
import PageTransition from "@/components/PageTransition";
import Section from "@/components/Section";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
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
    <PageTransition>
      <Hero />
      <div className="space-y-24 sm:space-y-36">
        <section aria-labelledby="proyectos">
          <h2
            id="proyectos"
            className="mb-9 text-4xl font-bold tracking-[-0.03em] sm:text-6xl"
          >
            Proyectos
          </h2>
          <FeaturedProjects />
          <h3 className="mb-8 mt-20 text-3xl font-bold tracking-[-0.02em] sm:mt-28 sm:text-4xl">
            Más trabajos
          </h3>
          <OtherProjects />
        </section>

        <Section id="experiencia" title="Experiencia">
          <Timeline entries={experience} icon={Briefcase} />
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

        <Section id="formacion" title="Formación">
          <Timeline entries={education} icon={GraduationCap} />
        </Section>

        <Contact />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </PageTransition>
  );
}
