import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ProjectCover from "@/components/ProjectCover";
import { featuredProjects, type FeaturedProject } from "@/data/projects";

function FeaturedCard({ project, wide }: { project: FeaturedProject; wide: boolean }) {
  const { tone } = project;

  return (
    <article
      style={{ backgroundColor: tone.background, color: tone.foreground }}
      className={`group relative grid h-full overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] ${
        wide ? "lg:min-h-[30rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : "grid-rows-[1fr_auto]"
      }`}
    >
      <div className="flex flex-col p-7 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              <Link
                href={`/proyectos/${project.slug}`}
                transitionTypes={["nav-forward"]}
                className="outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:outline-2 focus-visible:after:-outline-offset-6 focus-visible:after:outline-current"
              >
                {project.name}
              </Link>
            </h3>
            <p style={{ color: tone.muted }} className="mt-2">
              {project.kind}
            </p>
          </div>
          <span
            aria-hidden="true"
            style={{ backgroundColor: tone.accent, color: tone.background }}
            className="grid size-12 shrink-0 place-items-center rounded-full transition-[rotate,scale] duration-500 ease-out-expo group-hover:rotate-45 group-hover:scale-110"
          >
            <ArrowUpRight className="size-5" />
          </span>
        </div>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed">{project.summary}</p>
        <p
          style={{ color: tone.muted }}
          className={`mt-5 text-[0.9375rem] leading-relaxed ${wide ? "lg:mt-auto lg:pt-6" : ""}`}
        >
          <span className="block font-medium" style={{ color: tone.foreground }}>
            {project.role}
          </span>
          {project.stack.join(", ")}
        </p>
      </div>
      <div
        className={
          wide
            ? "relative h-64 sm:h-96 lg:h-auto"
            : "h-64 overflow-hidden px-7 sm:h-80 sm:px-10"
        }
      >
        <div
          className={`transition-[translate,scale] duration-700 ease-out-expo group-hover:-translate-y-3 group-hover:scale-[1.02] ${
            wide
              ? "absolute left-7 top-2 w-[115%] sm:left-10 lg:left-4 lg:top-14 lg:w-[108%]"
              : ""
          }`}
        >
          <ProjectCover
            project={project}
            eager={wide}
            sizes="(min-width: 1024px) 680px, 110vw"
            className={wide ? "rounded-2xl shadow-2xl shadow-black/40" : ""}
          />
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProjects() {
  return (
    <ul className="grid gap-5 lg:grid-cols-2">
      {featuredProjects.map((project, index) => (
        <li key={project.slug} className={`reveal ${index === 0 ? "lg:col-span-2" : ""}`}>
          <FeaturedCard project={project} wide={index === 0} />
        </li>
      ))}
    </ul>
  );
}
