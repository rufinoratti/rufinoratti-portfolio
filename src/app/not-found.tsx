import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Página no encontrada",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <PageTransition>
      <section className="mt-8 rounded-[2rem] bg-brand px-6 py-16 sm:mt-10 sm:rounded-[2.5rem] sm:px-14 sm:py-28">
        <h1 className="max-w-[12ch] text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] sm:text-8xl">
          Esta página no existe
        </h1>
        <p className="mt-6 max-w-[45ch] text-lg leading-relaxed">
          Puede que el enlace esté mal escrito o que la página haya cambiado de lugar.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/"
            className="button group bg-ink text-surface hover:bg-surface hover:text-ink focus-visible:outline-ink"
          >
            Ir al inicio
            <ArrowRight aria-hidden="true" className="group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/#proyectos"
            className="button border-[1.5px] border-ink/35 hover:border-ink focus-visible:outline-ink"
          >
            Ver proyectos
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
