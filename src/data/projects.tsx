import { TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const skill = (title: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-bold">{title}</span>,
});

const PROJECT_SKILLS = {
  addie: skill("ADDIE"),
  bloom: skill("Bloom"),
  coi: skill("CoI"),
  storyline: skill("Storyline"),
  genially: skill("Genially"),
  react: skill("React"),
  php: skill("PHP"),
  video: skill("Vidéo"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  skills: Skill[];
  content: ReactNode;
  github?: string;
  live?: string;
};

const CaseStudy = (props: {
  contexte: string;
  probleme: string;
  solution: string;
  resultat: string;
}) => (
  <div className="space-y-6">
    {(
      [
        ["Contexte", props.contexte],
        ["Problème", props.probleme],
        ["Solution", props.solution],
        ["Résultat", props.resultat],
      ] as const
    ).map(([label, text]) => (
      <div key={label}>
        <h5 className="font-bold">{label}</h5>
        <TypographyP>{text}</TypographyP>
      </div>
    ))}
  </div>
);

const projects: Project[] = [
  {
    id: "apprendre-collaborer-distance",
    category: "Conception e-learning",
    title: "Apprendre à collaborer à distance",
    src: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1080&q=80",
    live: "https://jumpshare.com/embed/R41toDQ5BXwDtmQtaiPd",
    skills: [PROJECT_SKILLS.addie, PROJECT_SKILLS.bloom, PROJECT_SKILLS.coi],
    content: (
      <CaseStudy
        contexte={"Module réalisé dans le cadre d'une formation universitaire, à destination d'apprenants amenés à travailler en groupe à distance."}
        probleme={"Sans méthode explicite, les apprenants peinent à s'organiser en autonomie : coordination fragile, rôles peu définis et motivation difficile à maintenir."}
        solution={"Analyse du besoin puis conception selon ADDIE. Les objectifs d'apprentissage sont formulés à l'aide de la taxonomie de Bloom et alignés avec les activités interactives, la répartition des rôles et l'évaluation formative."}
        resultat={"Un parcours structuré qui outille les apprenants pour répartir les responsabilités, communiquer au sein du groupe, gérer leur temps et entretenir leur motivation."}
      />
    ),
  },
  {
    id: "reduire-gaspillage-entreprise",
    category: "Formation e-learning",
    title: "Réduire le gaspillage en entreprise",
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr75jTTZ7Jkk7xPOwPmOdCoUz8rcRcRG1cyg&s",
    live: "https://jumpshare.com/embed/KFkHHYAtLfj1VQnOFwqg",
    skills: [PROJECT_SKILLS.storyline],
    content: (
      <CaseStudy
        contexte={"Formation destinée aux employés et aux managers, dans une démarche d'amélioration de la performance organisationnelle."}
        probleme={"Les gaspillages de temps, de ressources, d'énergie ou de budget sont souvent mal identifiés, faute de repères et de méthodes concrètes pour agir."}
        solution={"Conception d'un module modulaire sous Articulate Storyline : découverte des types de gaspillage, méthodes de réduction, puis mises en situation et quiz interactifs dans des scénarios progressifs."}
        resultat={"Un dispositif qui entraîne l'apprenant à reconnaître les gaspillages dans des situations professionnelles et à envisager des actions correctives applicables à son contexte."}
      />
    ),
  },
  {
    id: "mystery-breakout",
    category: "Serious Game",
    title: "Mystery Breakout",
    src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1080&q=80",
    live: "https://view.genially.com/69fb8844176d2c69f32bf477",
    skills: [PROJECT_SKILLS.genially],
    content: (
      <CaseStudy
        contexte={"Serious game conçu pour des apprenants en mathématiques, dans une approche d'apprentissage par le jeu."}
        probleme={"Les exercices répétitifs mobilisent peu les apprenants, alors que la maîtrise des notions mathématiques demande une pratique régulière."}
        solution={"Scénarisation d'une enquête sur une disparition : l'apprenant résout des énigmes de difficulté croissante, obtient des clés et débloque les niveaux, avec feedback immédiat et indices."}
        resultat={"Une expérience interactive dans laquelle chaque énigme fait avancer le récit, donnant un but explicite à la pratique mathématique et logique."}
      />
    ),
  },
  {
    id: "planete-propre",
    category: "Développement EdTech",
    title: "Planète Propre",
    src: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=1080&q=80",
    live: "https://eco-kids-game.vercel.app",
    skills: [PROJECT_SKILLS.react],
    content: (
      <CaseStudy
        contexte={"Application conçue pour sensibiliser les jeunes enfants au recyclage et aux gestes écoresponsables."}
        probleme={"À 4-6 ans, le tri des déchets reste abstrait : il faut des manipulations simples, des repères visuels et un retour immédiat adaptés à l'âge."}
        solution={"Conception et développement en React de deux activités complémentaires, un jeu de tri et un puzzle éducatif, dans une interface colorée et animée pensée pour de jeunes utilisateurs."}
        resultat={"Une application web accessible en ligne, qui permet à l'enfant de s'exercer au tri et d'être guidé par un retour visuel après ses réponses."}
      />
    ),
  },
  {
    id: "plateforme-lms-php",
    category: "Plateforme e-learning",
    title: "Plateforme LMS en PHP",
    src: "https://cdn.elearningindustry.com/wp-content/uploads/2024/12/A-Step-By-Step-Guide-To-Successfully-Implementing-A-Corporate-LMS.jpg",
    live: "https://jumpshare.com/embed/izvFKrys5l7FpNnNVcHA",
    skills: [PROJECT_SKILLS.php],
    content: (
      <CaseStudy
        contexte={"Projet de développement web visant à transformer un template LMS PHP existant en base de plateforme e-learning."}
        probleme={"Le template initial, statique et générique, ne répondait pas suffisamment aux usages distincts des apprenants et des formateurs."}
        solution={"Adaptation des interfaces et de la structure des pages : listes et détails des cours, progression, tableaux de bord différenciés, mode sombre et responsive design."}
        resultat={"Une base d'interface LMS évolutive, avec une structure préparée pour l'authentification et une future intégration backend."}
      />
    ),
  },
  {
    id: "je-ne-suis-pas-ma-maladie",
    category: "Création audiovisuelle",
    title: "Je ne suis pas ma maladie",
    src: "https://i.ibb.co/gML7cfRT/je-ne-suis-pas-ma-maladie.png",
    live: "https://drive.google.com/file/d/1CZzuuSGBw7o8f_JtmsZIoaSxcrtjARmB/preview",
    skills: [PROJECT_SKILLS.video],
    content: (
      <CaseStudy
        contexte={"Œuvre réalisée dans le cadre d'un travail universitaire en humanités médicales, explorant la relation entre soignant et patient."}
        probleme={"La douleur liée à l'endométriose, invisible, est souvent minimisée : les patientes peuvent avoir du mal à faire entendre et reconnaître leur souffrance."}
        solution={"Écriture d'une narration audiovisuelle autour de témoignages de patientes, mise en forme par un montage manuel sous Premiere Pro et des animations sous After Effects."}
        resultat={"Une œuvre de sensibilisation qui donne une place à la parole des patientes et invite à regarder la personne au-delà de sa maladie."}
      />
    ),
  },
];

export default projects;