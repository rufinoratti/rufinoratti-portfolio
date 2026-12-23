import type { Entry } from "@/data/profile";

export default function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="space-y-10">
      {entries.map((entry) => (
        <li key={entry.title}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-lg font-medium tracking-tight">{entry.title}</h3>
            <p className="text-sm tabular-nums text-muted">{entry.period}</p>
          </div>
          <p className="mt-1 text-muted">{entry.place}</p>
          <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-border">
            {entry.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
