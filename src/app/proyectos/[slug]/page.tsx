import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ExternalLink from "@/components/ExternalLink";
import Section from "@/components/Section";
import { featuredProjects, type ProjectImage } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) return {};

  const url = `/proyectos/${slug}`;
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "es_AR",
      url,
      title: `${project.name} | ${project.kind}`,
      description: project.summary,
      images: ["/opengraph-image"],
    },
  };
}

function Figure({ image, eager = false }: { image: ProjectImage; eager?: boolean }) {
  return (
    <figure>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={eager ? "eager" : "lazy"}
        sizes="(min-width: 1152px) 1088px, 100vw"
        className="w-full rounded-md border border-border"
      />
      <figcaption className="mt-3 text-sm text-muted">{image.caption}</figcaption>
    </figure>
  );
}

export default async function ProjectPage({ params }: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const index = featuredProjects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = featuredProjects[index];
  const next = featuredProjects[(index + 1) % featuredProjects.length];
  const facts = [
    { label: "Rol", value: project.role },
    { label: "Período", value: project.period },
    { label: "Stack", value: project.stack.join(", ") },
  ].filter((fact) => fact.value);

  return (
    <article>
      <header className="grid gap-x-16 gap-y-10 pb-12 pt-10 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          <Link href="/#proyectos" className="text-link inline-block py-2 text-[0.9375rem] text-muted">
            Todos los proyectos
          </Link>
          <h1 className="mt-6 text-5xl font-semibold tracking-[-0.045em] sm:text-7xl">
            {project.name}
          </h1>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            {project.summary}
          </p>
          <ExternalLink href={project.link.href} className="button-primary mt-8">
            {project.link.label}
          </ExternalLink>
        </div>
        <dl className="space-y-5 self-end border-t border-border pt-5 text-[0.9375rem] lg:border-t-0 lg:pt-0">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-muted">{fact.label}</dt>
              <dd className="mt-0.5">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="pb-14 sm:pb-20">
        <Figure image={project.cover} eager />
      </div>

      <Section id="contexto" title="Contexto">
        <p className="max-w-[65ch] text-lg leading-relaxed">{project.context}</p>
      </Section>
      <Section id="trabajo" title={project.work.title}>
        <ul className="max-w-[68ch] list-disc space-y-3 pl-5 leading-relaxed marker:text-muted">
          {project.work.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
      <Section id="funcionamiento" title="Cómo funciona">
        <div className="space-y-9">
          {project.details.map((detail) => (
            <div key={detail.title}>
              <h3 className="text-lg font-medium tracking-tight">{detail.title}</h3>
              <p className="mt-2 max-w-[65ch] leading-relaxed text-muted">{detail.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {project.gallery.length > 0 ? (
        <div className="space-y-12 pb-14 sm:pb-20">
          {project.gallery.map((image) => (
            <Figure key={image.src} image={image} />
          ))}
        </div>
      ) : null}

      <nav aria-label="Siguiente proyecto" className="border-t border-border py-12 sm:py-16">
        <p className="text-muted">Siguiente proyecto</p>
        <Link
          href={`/proyectos/${next.slug}`}
          className="mt-1 inline-block text-3xl font-semibold tracking-tight transition-colors hover:text-accent sm:text-4xl"
        >
          {next.name}
        </Link>
      </nav>
    </article>
  );
}
