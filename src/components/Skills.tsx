import { Database, FileText, Sparkles, type LucideIcon } from "lucide-react";
import {
  siCss,
  siExpress,
  siFramer,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMercadopago,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import { skills } from "@/data/profile";

const logos: Record<string, SimpleIcon> = {
  React: siReact,
  "React Native": siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  Express: siExpress,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  "Mercado Pago API": siMercadopago,
  Python: siPython,
  Java: siOpenjdk,
  Git: siGit,
  GitHub: siGithub,
  Vercel: siVercel,
  Postman: siPostman,
  Framer: siFramer,
};

const genericIcons: Record<string, LucideIcon> = {
  Motion: Sparkles,
  SQL: Database,
  "Microsoft Office": FileText,
};

function SkillIcon({ name }: { name: string }) {
  const logo = logos[name];
  if (logo) {
    return (
      <svg viewBox="0 0 24 24" fill={`#${logo.hex}`} aria-hidden="true" className="size-5">
        <path d={logo.path} />
      </svg>
    );
  }
  const Icon = genericIcons[name];
  return Icon ? <Icon aria-hidden="true" className="size-5 text-accent" /> : null;
}

export default function Skills() {
  return (
    <dl className="grid gap-x-12 gap-y-9 md:grid-cols-2">
      {skills.map((group) => (
        <div key={group.area}>
          <dt className="font-display text-xl font-semibold tracking-tight">{group.area}</dt>
          <dd>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex h-11 items-center gap-2.5 rounded-full bg-surface px-4 text-[0.9375rem] transition-[translate,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/10"
                >
                  <SkillIcon name={item} />
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
