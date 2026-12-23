import { skills } from "@/data/profile";

export default function SkillList() {
  return (
    <dl className="space-y-4 leading-relaxed">
      {skills.map((group) => (
        <div key={group.area} className="grid gap-x-8 sm:grid-cols-[10rem_minmax(0,1fr)]">
          <dt className="text-muted">{group.area}</dt>
          <dd>{group.items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
