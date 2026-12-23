import { Mail } from "lucide-react";
import CopyEmail from "@/components/CopyEmail";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section
      aria-labelledby="contacto"
      className="reveal rounded-[2rem] bg-brand px-6 py-14 sm:rounded-[2.5rem] sm:px-14 sm:py-20"
    >
      <h2
        id="contacto"
        className="max-w-[14ch] text-4xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-7xl"
      >
        ¿Trabajamos juntos?
      </h2>
      <p className="mt-6 max-w-[45ch] text-lg leading-relaxed sm:text-xl">
        Estoy disponible para nuevas oportunidades laborales y proyectos freelance.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="button bg-ink text-surface hover:bg-surface hover:text-ink focus-visible:outline-ink"
        >
          <Mail aria-hidden="true" />
          {profile.email}
        </a>
        <CopyEmail email={profile.email} />
      </div>
    </section>
  );
}
