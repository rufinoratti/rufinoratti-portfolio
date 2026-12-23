import { ArrowUpRight, Code } from "lucide-react";
import Image from "next/image";
import ExternalLink from "@/components/ExternalLink";
import { otherProjects, type OtherProject } from "@/data/projects";

function OtherCard({ project }: { project: OtherProject }) {
  const Icon = project.link?.label === "Código" ? Code : ArrowUpRight;

  return (
    <article className="group relative">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-tint">
        <Image
          src={project.image}
          alt={`Página de inicio de ${project.name}`}
          width={1200}
          height={750}
          sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
          className={`w-full transition-[scale] duration-700 ease-out-expo ${
            project.link ? "group-hover:scale-105" : ""
          }`}
        />
        {project.link ? (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 flex h-10 items-center gap-2 rounded-full bg-surface px-4 text-sm font-medium shadow-lg shadow-ink/20 transition-colors duration-300 group-hover:bg-brand"
          >
            {project.link.label}
            <Icon className="size-4" />
          </span>
        ) : (
          <span className="absolute bottom-3 right-3 flex h-10 items-center rounded-full bg-ink/80 px-4 text-sm text-surface">
            Sitio fuera de línea
          </span>
        )}
      </div>
      <h4 className="mt-4 font-display text-xl font-semibold tracking-tight">
        {project.link ? (
          <ExternalLink
            href={project.link.href}
            className="outline-none transition-colors focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent after:absolute after:inset-0 after:z-10 after:rounded-3xl group-hover:text-accent"
          >
            {project.name}
          </ExternalLink>
        ) : (
          project.name
        )}
      </h4>
      <p className="mt-1">{project.kind}</p>
      <p className="mt-1 text-[0.9375rem] text-muted">{project.stack}</p>
    </article>
  );
}

export default function OtherProjects() {
  return (
    <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {otherProjects.map((project) => (
        <li key={project.name} className="reveal">
          <OtherCard project={project} />
        </li>
      ))}
    </ul>
  );
}
