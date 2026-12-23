import Link from "next/link";
import { profile } from "@/data/profile";

const links = [
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#experiencia", label: "Experiencia", desktopOnly: true },
  { href: "/cv", label: "CV" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link href="/" className="py-3 text-[0.9375rem] font-semibold tracking-tight">
          {profile.name}
        </Link>
        <ul className="flex gap-5 text-[0.9375rem] text-muted sm:gap-8">
          {links.map((link) => (
            <li key={link.href} className={link.desktopOnly ? "hidden sm:block" : undefined}>
              <Link href={link.href} className="block py-3 transition-colors hover:text-ink">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
