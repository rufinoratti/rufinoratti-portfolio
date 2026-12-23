import Image from "next/image";
import { ViewTransition } from "react";
import type { FeaturedProject } from "@/data/projects";

/** La misma imagen en la tarjeta y en la página del proyecto, unidas por la transición. */
export default function ProjectCover({
  project,
  sizes,
  eager = false,
  className = "",
}: {
  project: FeaturedProject;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const { slug, cover } = project;

  return (
    <ViewTransition name={`cover-${slug}`} share="morph" default="none">
      <Image
        src={cover.src}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        loading={eager ? "eager" : "lazy"}
        sizes={sizes}
        className={`h-auto w-full ${className}`}
      />
    </ViewTransition>
  );
}
