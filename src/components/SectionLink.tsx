"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/**
 * Dentro del inicio usa un ancla nativa, que vuelve a desplazarse aunque el hash no cambie.
 * El desplazamiento suave se activa solo en el clic: como regla global también se aplicaría
 * al volver atrás en el navegador.
 */
function scrollSmoothly() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  root.style.scrollBehavior = "smooth";
  setTimeout(() => {
    root.style.scrollBehavior = "";
  }, 1000);
}

export default function SectionLink({
  href,
  children,
  className,
  "aria-label": ariaLabel,
}: Pick<ComponentProps<"a">, "children" | "className" | "aria-label"> & {
  href: "/" | `/#${string}`;
}) {
  const shared = { className, "aria-label": ariaLabel };

  if (usePathname() === "/") {
    return (
      <a {...shared} href={href === "/" ? "#top" : href.slice(1)} onClick={scrollSmoothly}>
        {children}
      </a>
    );
  }

  return (
    <Link {...shared} href={href} transitionTypes={["nav-back"]}>
      {children}
    </Link>
  );
}
