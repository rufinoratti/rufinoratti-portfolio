import Image from "next/image";
import Link from "next/link";
import { featuredProjects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <ul className="space-y-16 sm:space-y-24">
      {featuredProjects.map((project, index) => (
        <li key={project.slug}>
          <article className="group relative grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="overflow-hidden rounded-md border border-border bg-subtle">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(min-width: 1152px) 620px, (min-width: 1024px) 56vw, 100vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                <Link
                  href={`/proyectos/${project.slug}`}
                  className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-1 text-muted">{project.kind}</p>
              <p className="mt-5 leading-relaxed">{project.summary}</p>
              <p
                aria-hidden="true"
                className="mt-4 self-start underline decoration-border underline-offset-[0.3em] transition-colors group-hover:text-accent group-hover:decoration-current"
              >
                Ver proyecto
              </p>
              <dl className="mt-6 space-y-3 border-t border-border pt-5 text-[0.9375rem] lg:mt-auto">
                <div className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-4">
                  <dt className="text-muted">Rol</dt>
                  <dd>{project.role}</dd>
                </div>
                {project.stack.length > 0 ? (
                  <div className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-4">
                    <dt className="text-muted">Stack</dt>
                    <dd>{project.stack.join(", ")}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
