import type { LucideIcon } from "lucide-react";
import type { Entry } from "@/data/profile";

export default function Timeline({
  entries,
  icon: Icon,
}: {
  entries: Entry[];
  icon: LucideIcon;
}) {
  return (
    <ol className="space-y-10">
      {entries.map((entry) => (
        <li key={entry.title} className="group relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5">
          <span
            aria-hidden="true"
            className="absolute -bottom-8 left-6 top-14 w-0.5 -translate-x-1/2 rounded-full bg-border group-last:hidden"
          />
          <span
            aria-hidden="true"
            className="grid size-12 place-items-center rounded-full bg-tint text-accent transition-colors duration-300 group-hover:bg-brand group-hover:text-ink"
          >
            <Icon className="size-5" />
          </span>
          <div>
            <p className="text-sm text-accent">{entry.period}</p>
            <h3 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">
              {entry.title}
            </h3>
            <p className="mt-1 text-muted">{entry.place}</p>
            {entry.summary ? (
              <p className="mt-4 max-w-[65ch] leading-relaxed">{entry.summary}</p>
            ) : null}
            <ul className="mt-4 max-w-[65ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-brand">
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
