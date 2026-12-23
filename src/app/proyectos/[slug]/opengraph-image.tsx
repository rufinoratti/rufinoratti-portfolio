import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

export const alt = `Proyecto de ${profile.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return featuredProjects.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  const { tone } = project;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: tone.background,
          color: tone.foreground,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, letterSpacing: -6 }}>{project.name}</div>
          <div style={{ fontSize: 46, marginTop: 20, color: tone.muted }}>{project.kind}</div>
        </div>
        <div
          style={{
            display: "flex",
            borderTop: `3px solid ${tone.accent}`,
            paddingTop: 32,
            fontSize: 30,
          }}
        >
          {`${profile.name}, ${profile.role}`}
        </div>
      </div>
    ),
    size,
  );
}
