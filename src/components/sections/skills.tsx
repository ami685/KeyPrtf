
"use client";

import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const skillGroups = [
  {
    title: "Ingénierie pédagogique",
    description: "Conception et structuration des expériences d’apprentissage",
    skills: [
      "Analyse des besoins en formation",
      "Ingénierie pédagogique",
      "Méthode ADDIE",
      "Taxonomie de Bloom",
      "Scénarisation pédagogique",
      "Évaluation des apprentissages",
      "Digital Learning",
      "Learning Experience Design",
    ],
  },
  {
    title: "Outils EdTech & LMS",
    description: "Création de contenus et environnements d’apprentissage",
    skills: [
      "Articulate 360",
      "iSpring Suite",
      "Moodle",
      "Genially",
      "Google Classroom",
      "H5P",
      "Microsoft Forms",
      "Canva",
    ],
  },
  {
    title: "Création multimédia",
    description: "Production de ressources pédagogiques multimédias",
    skills: [
      "Adobe Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "OBS Studio",
      "Montage vidéo",
      "Motion Design",
      "Storyboarding",
      "Design pédagogique",
    ],
  },
  {
    title: "Développement & technologies",
    description: "Développement de solutions numériques éducatives",
    skills: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "PHP & MySQL",
      "Git & GitHub",
      "API Integration",
      "UI/UX Design",
      "IA générative",
    ],
  },
];

const SkillsSection = () => {
  return (
    <SectionWrapper
      id="skills"
      className="flex min-h-screen w-full flex-col justify-center py-24"
    >
      <SectionHeader
        id="skills"
        title="Compétences"
        desc="Une approche qui combine pédagogie, design et technologie."
      />

      <div className="mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <section
            key={group.title}
            className="group rounded-2xl border border-border/60 bg-secondary/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-secondary/40"
          >
            <div className="mb-5 flex items-start gap-4">
              <span className="text-sm font-semibold text-primary">
                0{index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold">{group.title}</h3>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-border/60 bg-background/60 px-3 py-2 text-xs font-medium text-foreground/80 transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
