import { Document, Link, Page, StyleSheet, Text, type TextProps, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import {
  education,
  experience,
  languages,
  profile,
  siteUrl,
  skills,
  type Entry,
} from "@/data/profile";
import { cvProjects } from "@/data/projects";

const styles = StyleSheet.create({
  page: {
    paddingVertical: 38,
    paddingHorizontal: 46,
    fontFamily: "Helvetica",
    fontSize: 9.5,
    lineHeight: 1.4,
    color: "#1a1a1a",
  },
  name: { fontFamily: "Helvetica-Bold", fontSize: 23, lineHeight: 1.2 },
  role: { fontSize: 12, color: "#555555", marginBottom: 5 },
  link: { color: "#1a1a1a", textDecoration: "none" },
  section: { marginTop: 11 },
  heading: {
    fontFamily: "Helvetica-Bold",
    fontSize: 11.5,
    borderBottomWidth: 0.75,
    borderBottomColor: "#bbbbbb",
    paddingBottom: 2,
    marginBottom: 6,
  },
  item: { marginBottom: 7 },
  bold: { fontFamily: "Helvetica-Bold" },
  muted: { color: "#555555" },
  point: { paddingLeft: 9, textIndent: -9 },
});

// La separación automática de sílabas usa reglas del inglés y corta mal el español.
const keepWord = (word: string) => [word];

function T({ children, style }: { children: ReactNode; style?: TextProps["style"] }) {
  return (
    <Text style={style} hyphenationCallback={keepWord}>
      {children}
    </Text>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <T style={styles.heading}>{title}</T>
      {children}
    </View>
  );
}

function Entries({ entries }: { entries: Entry[] }) {
  return entries.map((entry) => (
    <View key={entry.title} style={styles.item} wrap={false}>
      <T style={styles.bold}>{entry.title}</T>
      <T style={styles.muted}>
        {entry.place} | {entry.period}
      </T>
      {entry.summary ? <T>{entry.summary}</T> : null}
      {entry.points.map((point) => (
        <T key={point} style={styles.point}>
          •  {point}
        </T>
      ))}
    </View>
  ));
}

const shortUrl = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

export function CvDocument() {
  return (
    <Document
      title={`CV de ${profile.name}`}
      author={profile.name}
      subject={profile.role}
      language="es-AR"
    >
      <Page size="A4" style={styles.page}>
        <T style={styles.name}>{profile.name}</T>
        <T style={styles.role}>{profile.role}</T>
        <T>
          {profile.location} |{" "}
          <Link src={`mailto:${profile.email}`} style={styles.link}>
            {profile.email}
          </Link>
        </T>
        <T>
          {[profile.linkedin, profile.github, siteUrl].map((url, index) => (
            <Text key={url}>
              {index > 0 ? " | " : ""}
              <Link src={url} style={styles.link}>
                {shortUrl(url)}
              </Link>
            </Text>
          ))}
        </T>

        <Block title="Perfil">
          <T>{profile.summary}</T>
        </Block>
        <Block title="Experiencia laboral">
          <Entries entries={experience} />
        </Block>
        <Block title="Proyectos">
          {cvProjects.map((project) => (
            <View key={project.slug} style={styles.item} wrap={false}>
              <T style={styles.bold}>{project.name}</T>
              <T style={styles.muted}>
                {project.role} |{" "}
                <Link src={project.link.href} style={{ ...styles.link, color: "#555555" }}>
                  {shortUrl(project.link.href)}
                </Link>
              </T>
              <T>{project.cvSummary}</T>
              {project.stack.length > 0 ? <T>Stack: {project.stack.join(", ")}</T> : null}
            </View>
          ))}
        </Block>
        <Block title="Formación">
          <Entries entries={education} />
        </Block>
        <Block title="Tecnologías">
          {skills.map((group) => (
            <T key={group.area}>
              <Text style={styles.bold}>{group.area}: </Text>
              {group.items.join(", ")}
            </T>
          ))}
        </Block>
        <Block title="Idiomas">
          <T>
            {languages.map(({ name, level }) => `${name}: ${level}`).join(" | ")}
          </T>
        </Block>
      </Page>
    </Document>
  );
}
