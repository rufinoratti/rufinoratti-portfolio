import { ArrowDown } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import SectionLink from "@/components/SectionLink";
import SocialLinks from "@/components/SocialLinks";
import { profile } from "@/data/profile";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section className="grid items-center gap-x-12 gap-y-16 pb-24 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:pb-32">
      <div>
        <h1
          className="rise text-[clamp(3.5rem,14vw,7rem)] font-extrabold leading-[0.88] tracking-[-0.045em]"
        >
          Rufino
          <br />
          Ratti
        </h1>
        <p
          style={delay(90)}
          className="rise mt-7 max-w-[26ch] font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl sm:leading-tight"
        >
          Desarrollador full stack. Construyo aplicaciones web{" "}
          <span className="text-accent">de punta a punta.</span>
        </p>
        <p
          style={delay(160)}
          className="rise mt-5 max-w-[52ch] text-lg leading-relaxed text-muted"
        >
          Hoy trabajo en el frontend y backend de Nomatalk. También fundé
          PassNow, una ticketera online, y estudio Gestión de Tecnología de la
          Información en UADE.
        </p>
        <div style={delay(230)} className="rise mt-9 flex flex-wrap gap-3">
          <SectionLink href="/#proyectos" className="button button-ink group">
            Ver proyectos
            <ArrowDown aria-hidden="true" className="group-hover:translate-y-0.5" />
          </SectionLink>
          <SocialLinks />
        </div>
      </div>

      <Image
        src="/rufino-ratti.webp"
        alt={`Retrato de ${profile.name}`}
        width={800}
        height={1000}
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 640px) 384px, 320px"
        style={delay(180)}
        className="rise mx-auto w-full max-w-80 rounded-[2.5rem] sm:max-w-96"
      />
    </section>
  );
}
