import { config } from "@/data/config";
import { EDUCATION, EXPERIENCE } from "@/data/constants";
import projects from "@/data/projects";

export function GET() {
  const projectLines = projects.map((p) => {
    const source = p.github ? ` (code source: ${p.github})` : "";
    return p.live
      ? `- [${p.title}](${p.live}): ${p.category}${source}`
      : `- ${p.title}: ${p.category}${source}`;
  });

  const experience = EXPERIENCE.flatMap((e) => [
    `### ${e.title}, ${e.company}`,
    e.periods.map((p) => `${p.start} - ${p.end}`).join(", "),
    "",
    ...e.description.map((d) => `- ${d}`),
    "",
  ]);

  const education = EDUCATION.map(
    (item) => `- ${item.degree}, ${item.institution}`
  );

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Projets",
    "",
    ...projectLines,
    "",
    "## Formation",
    "",
    ...education,
    "",
    "## Expérience",
    "",
    ...experience,
    "## Contact",
    "",
    `- Email: ${config.email}`,
    `- Téléphone: ${config.phone}`,
    `- Localisation: ${config.location}`,
    `- Langues: ${config.languages.join(", ")}`,
    `- Formulaire de contact: ${config.site}/#contact`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
