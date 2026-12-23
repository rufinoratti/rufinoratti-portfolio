import { FileText } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";

const links = [
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#experiencia", label: "Experiencia", desktopOnly: true },
  { href: "/#contacto", label: "Contacto" },
];

export default function Header() {
  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-3 z-50 mx-auto max-w-6xl px-3 sm:px-8"
    >
      <nav
        aria-label="Principal"
        className="flex h-16 items-center justify-between rounded-full border border-border bg-surface/95 pl-3 pr-2.5 shadow-[0_8px_30px_-12px_rgb(60_30_10/0.18)] backdrop-blur-xl"
      >
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          aria-label={`${profile.name}, inicio`}
          className="group flex items-center gap-3 rounded-full"
        >
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-full bg-brand font-display text-[0.9375rem] font-bold tracking-tight transition-[rotate] duration-500 ease-out-expo group-hover:-rotate-12"
          >
            RR
          </span>
          <span className="hidden font-display text-lg font-semibold tracking-tight sm:block">
            {profile.name}
          </span>
        </Link>
        <ul className="flex items-center text-[0.9375rem] sm:gap-1">
          {links.map((link) => (
            <li key={link.href} className={link.desktopOnly ? "hidden sm:block" : undefined}>
              <Link
                href={link.href}
                transitionTypes={["nav-back"]}
                className="flex h-11 items-center rounded-full px-3 transition-colors hover:bg-tint hover:text-accent sm:px-4"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="ml-1">
            <Link
              href="/cv"
              transitionTypes={["nav-forward"]}
              className="button button-ink min-h-11 px-4.5"
            >
              <FileText aria-hidden="true" />
              CV
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
