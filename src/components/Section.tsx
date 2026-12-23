import type { ReactNode } from "react";

export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="grid gap-x-12 gap-y-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
    >
      <h2
        id={`${id}-titulo`}
        className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl lg:sticky lg:top-28 lg:self-start"
      >
        {title}
      </h2>
      <div className="reveal">{children}</div>
    </section>
  );
}
