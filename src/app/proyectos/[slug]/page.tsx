import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GithubIcon } from "@/components/BrandIcons";
import ExternalLink from "@/components/ExternalLink";
import PageTransition from "@/components/PageTransition";
import ProjectCover from "@/components/ProjectCover";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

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
      siteName: profile.name,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const index = featuredProjects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = featuredProjects[index];
  const next = featuredProjects[(index + 1) % featuredProjects.length];
  const { tone } = project;
  const isRepository = project.link.href.startsWith("https://github.com");
  const facts = [
    { label: "Rol", value: project.role },
    { label: "Período", value: project.period },
    { label: "Stack", value: project.stack.join(", ") },
  ].filter((fact) => fact.value);

  return (
    <PageTransition>
      <article className="pt-8 sm:pt-10">
        <header
          style={{ backgroundColor: tone.background, color: tone.foreground }}
          className="overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]"
        >
          <div className="px-6 pt-7 sm:px-14 sm:pt-12">
            <Link
              href="/#proyectos"
              transitionTypes={["nav-back"]}
              className="group -ml-2 inline-flex h-11 items-center gap-2 rounded-full px-2 focus-visible:outline-current"
            >
              <ArrowLeft
                aria-hidden="true"
                className="size-5 transition-[translate] duration-300 ease-out-expo group-hover:-translate-x-1"
              />
              Todos los proyectos
            </Link>
            <h1 className="mt-6 text-6xl font-extrabold leading-[0.95] tracking-[-0.04em] sm:text-8xl">
              {project.name}
            </h1>
            <div className="mt-7 grid gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <div>
                <p className="max-w-[52ch] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
                  {project.summary}
                </p>
                <ExternalLink
                  href={project.link.href}
                  className="button group mt-8 bg-(--button) text-(--button-text) hover:opacity-85 focus-visible:outline-current"
                  style={{ "--button": tone.accent, "--button-text": tone.background }}
                >
                  {isRepository ? <GithubIcon /> : null}
                  {project.link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </ExternalLink>
              </div>
              <dl className="space-y-4">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt style={{ color: tone.muted }} className="text-[0.9375rem]">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="mt-12 px-5 pb-5 sm:px-14 sm:pb-14">
            <ProjectCover
              project={project}
              eager
              sizes="(min-width: 1152px) 976px, 100vw"
              className="rounded-2xl sm:rounded-3xl"
            />
          </div>
        </header>

        <div className="mt-20 space-y-20 sm:mt-28 sm:space-y-28">
          <p className="reveal max-w-[34ch] text-balance font-display text-2xl font-medium leading-snug tracking-tight sm:text-4xl sm:leading-snug">
            {project.context}
          </p>

          <section aria-labelledby="trabajo">
            <h2 id="trabajo" className="text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              {project.work.title}
            </h2>
            <ul className="mt-9 grid gap-x-12 gap-y-5 md:grid-cols-2">
              {project.work.items.map((item) => (
                <li key={item} className="reveal flex gap-4 text-lg leading-relaxed">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: tone.background, color: tone.accent }}
                    className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full"
                  >
                    <Check className="size-4" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="funcionamiento">
            <h2
              id="funcionamiento"
              className="text-3xl font-bold tracking-[-0.03em] sm:text-5xl"
            >
              Cómo funciona
            </h2>
            <div className="mt-9 grid gap-5 lg:grid-cols-3">
              {project.details.map(({ icon: Icon, title, body }) => (
                <div key={title} className="reveal group rounded-[2rem] bg-tint p-7 sm:max-lg:flex sm:max-lg:gap-7">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: tone.background, color: tone.accent }}
                    className="grid size-13 shrink-0 place-items-center rounded-2xl transition-[rotate] duration-500 ease-out-expo group-hover:-rotate-8"
                  >
                    <Icon className="size-6" />
                  </span>
                  <div className="mt-6 sm:max-lg:mt-0">
                    <h3 className="text-xl font-semibold leading-tight tracking-tight">
                      {title}
                    </h3>
                    <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {project.gallery.map((image) => (
            <figure key={image.src} className="reveal">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="w-full rounded-3xl border border-border sm:rounded-[2.5rem]"
              />
              <figcaption className="mt-4 text-[0.9375rem] text-muted">
                {image.caption}
              </figcaption>
            </figure>
          ))}

          <nav aria-label="Siguiente proyecto">
            <Link
              href={`/proyectos/${next.slug}`}
              transitionTypes={["nav-forward"]}
              style={{ backgroundColor: next.tone.background, color: next.tone.foreground }}
              className="group flex items-center justify-between gap-6 rounded-[2rem] px-7 py-9 sm:rounded-[2.5rem] sm:px-14 sm:py-12"
            >
              <span>
                <span style={{ color: next.tone.muted }}>Siguiente proyecto</span>
                <span className="mt-1 block font-display text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
                  {next.name}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{ backgroundColor: next.tone.accent, color: next.tone.background }}
                className="grid size-14 shrink-0 place-items-center rounded-full transition-[translate] duration-500 ease-out-expo group-hover:translate-x-2 sm:size-18"
              >
                <ArrowRight className="size-6" />
              </span>
            </Link>
          </nav>
        </div>
      </article>
    </PageTransition>
  );
}
