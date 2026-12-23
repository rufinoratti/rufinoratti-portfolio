import { ArrowDown } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import SocialLinks from "@/components/SocialLinks";
import { profile } from "@/data/profile";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section className="grid items-center gap-x-12 gap-y-16 pb-24 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:pb-36">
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
          <a href="#proyectos" className="button button-ink group">
            Ver proyectos
            <ArrowDown aria-hidden="true" className="group-hover:translate-y-0.5" />
          </a>
          <SocialLinks />
        </div>
      </div>

      <div
        style={delay(180)}
        className="rise group relative mx-auto w-full max-w-[17rem] sm:max-w-[21rem]"
      >
        <div className="overflow-hidden rounded-[2.5rem] bg-brand">
          <Image
            src="/rufino-ratti.webp"
            alt={`Retrato de ${profile.name}`}
            width={640}
            height={800}
            loading="eager"
            sizes="(min-width: 640px) 336px, 272px"
            className="w-full mix-blend-multiply brightness-135"
          />
        </div>
        <Image
          src="/proyectos/passnow-tablero.webp"
          alt=""
          width={1520}
          height={1128}
          loading="eager"
          sizes="256px"
          className="absolute -bottom-14 -left-8 w-40 -rotate-6 rounded-2xl shadow-2xl shadow-ink/30 transition-[translate,rotate] duration-700 ease-out-expo group-hover:-translate-x-3 group-hover:translate-y-2 group-hover:-rotate-9 sm:-bottom-18 sm:-left-18 sm:w-50"
        />
        <div className="absolute -right-8 -top-8 w-36 rotate-6 rounded-3xl bg-[#dfe9c4] p-3 shadow-xl shadow-ink/15 transition-[translate,rotate] duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:translate-x-3 group-hover:rotate-9 sm:-right-14 sm:w-44">
          <Image
            src="/proyectos/nomatalk-app.webp"
            alt=""
            width={1179}
            height={1047}
            loading="eager"
            sizes="176px"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}
