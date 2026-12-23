import ExternalLink from "@/components/ExternalLink";
import { otherProjects } from "@/data/projects";

export default function OtherProjects() {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {otherProjects.map((project) => (
        <li
          key={project.name}
          className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 py-4 lg:grid-cols-[13rem_minmax(0,1fr)_16rem_4rem] lg:items-baseline"
        >
          <h4 className="font-medium">{project.name}</h4>
          <p className="col-start-1 text-[0.9375rem] lg:col-start-2">{project.kind}</p>
          <p className="col-start-1 text-[0.9375rem] text-muted lg:col-start-3">
            {project.stack}
          </p>
          {project.link ? (
            <p className="col-start-2 row-start-1 text-[0.9375rem] lg:col-start-4 lg:text-right">
              <ExternalLink href={project.link.href}>
                {project.link.label}
                <span className="sr-only"> de {project.name}</span>
              </ExternalLink>
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
