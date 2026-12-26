export enum SkillNames {
  STORYLINE = "storyline",
  RISE_360 = "rise360",
  GENIALLY = "genially",
  H5P = "h5p",
  MOODLE = "moodle",
  GOOGLE_CLASSROOM = "google-classroom",
  CANVAS = "canvas",
  CANVA = "canva",
  ADOBE_EXPRESS = "adobe-express",
  FIGMA = "figma",
  AFTER_EFFECTS = "after-effects",
  ADDIE = "addie",
  BLOOM = "bloom",
  COI = "coi",
  KOLB = "kolb",
  STORYTELLING = "storytelling",
  NOTION = "notion",
  GOOGLE_WORKSPACE = "google-workspace",
  PREMIERE_PRO = "premiere-pro",
  REACT = "react",
  PHP = "php",
  JAVASCRIPT = "javascript",
  HTML = "html",
  CSS = "css",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  keyboardIcon?: string;
  keyboardColor?: string;
  shortcut?: string;
};

const GENERIC_SKILL_ICON = "/assets/keyboard/logos/learning.svg";

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.STORYLINE]: {
    id: 1,
    name: "storyline",
    label: "Articulate Storyline",
    shortDescription: "Conception de modules interactifs.",
    color: "#f97316",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/storyline.svg",
    keyboardColor: "#f97316",
  },
  [SkillNames.RISE_360]: {
    id: 2,
    name: "rise360",
    label: "Rise 360",
    shortDescription: "Création de parcours e-learning responsive.",
    color: "#ec4899",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/rise360.svg",
    keyboardColor: "#ec4899",
  },
  [SkillNames.GENIALLY]: {
    id: 3,
    name: "genially",
    label: "Genially",
    shortDescription: "Création de contenus interactifs.",
    color: "#8b5cf6",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/genially.png",
    keyboardColor: "#8b5cf6",
  },
  [SkillNames.H5P]: {
    id: 4,
    name: "h5p",
    label: "H5P",
    shortDescription: "Création d’activités interactives.",
    color: "#0ea5e9",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/h5p.png",
    keyboardColor: "#0ea5e9",
  },
  [SkillNames.MOODLE]: {
    id: 5,
    name: "moodle",
    label: "Moodle",
    shortDescription: "Déploiement et configuration de parcours.",
    color: "#f59e0b",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/moodle.svg",
    keyboardColor: "#f59e0b",
  },
  [SkillNames.GOOGLE_CLASSROOM]: {
    id: 6,
    name: "google-classroom",
    label: "Google Classroom",
    shortDescription: "Organisation des activités et du suivi.",
    color: "#22c55e",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/google-classroom.svg",
    keyboardColor: "#22c55e",
  },
  [SkillNames.CANVAS]: {
    id: 7,
    name: "canvas",
    label: "Canvas",
    shortDescription: "Gestion de cours et d’activités.",
    color: "#ef4444",
    icon: "/assets/keyboard/logos/text-canvas.svg",
    keyboardIcon: "/assets/keyboard/logos/text-canvas.svg",
    keyboardColor: "#ef4444",
  },
  [SkillNames.CANVA]: {
    id: 8,
    name: "canva",
    label: "Canva",
    shortDescription: "Conception de supports visuels.",
    color: "#06b6d4",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/canva.ico",
    keyboardColor: "#06b6d4",
  },
  [SkillNames.ADOBE_EXPRESS]: {
    id: 9,
    name: "adobe-express",
    label: "Adobe Express",
    shortDescription: "Création de contenus graphiques.",
    color: "#a855f7",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/adobe-express.svg",
    keyboardColor: "#a855f7",
  },
  [SkillNames.FIGMA]: {
    id: 10,
    name: "figma",
    label: "Figma",
    shortDescription: "Conception d’interfaces et de maquettes.",
    color: "#f43f5e",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/figma.svg",
    keyboardColor: "#f43f5e",
  },
  [SkillNames.AFTER_EFFECTS]: {
    id: 11,
    name: "after-effects",
    label: "After Effects",
    shortDescription: "Animation et montage vidéo.",
    color: "#6366f1",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/after-effects.svg",
    keyboardColor: "#6366f1",
  },
  [SkillNames.ADDIE]: {
    id: 12,
    name: "addie",
    label: "ADDIE",
    shortDescription: "Méthode de conception pédagogique.",
    color: "#14b8a6",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/addie.svg",
    keyboardColor: "#14b8a6",
  },
  [SkillNames.BLOOM]: {
    id: 13,
    name: "bloom",
    label: "Bloom",
    shortDescription: "Structuration des objectifs d’apprentissage.",
    color: "#84cc16",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/bloom.svg",
    keyboardColor: "#84cc16",
  },
  [SkillNames.COI]: {
    id: 14,
    name: "coi",
    label: "Community of Inquiry",
    shortDescription: "Conception d’apprentissage collaboratif.",
    color: "#0284c7",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/coi.svg",
    keyboardColor: "#0284c7",
  },
  [SkillNames.KOLB]: {
    id: 15,
    name: "kolb",
    label: "Kolb",
    shortDescription: "Approche d’apprentissage par l’expérience.",
    color: "#d946ef",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/kolb.svg",
    keyboardColor: "#d946ef",
  },
  [SkillNames.STORYTELLING]: {
    id: 16,
    name: "storytelling",
    label: "Storytelling",
    shortDescription: "Mise en récit des contenus pédagogiques.",
    color: "#eab308",
    icon: GENERIC_SKILL_ICON,
    keyboardIcon: "/assets/keyboard/logos/storytelling.svg",
    keyboardColor: "#eab308",
  },
  [SkillNames.NOTION]: {
    id: 17,
    name: "notion",
    label: "Notion",
    shortDescription: "Organisation et documentation.",
    color: "#64748b",
    icon: "/assets/keyboard/logos/text-notion.svg",
    keyboardIcon: "/assets/keyboard/logos/text-notion.svg",
    keyboardColor: "#64748b",
  },
  [SkillNames.GOOGLE_WORKSPACE]: {
    id: 18,
    name: "google-workspace",
    label: "Google Workspace",
    shortDescription: "Outils collaboratifs.",
    color: "#2563eb",
    icon: "/assets/keyboard/logos/text-google-workspace.svg",
    keyboardIcon: "/assets/keyboard/logos/text-google-workspace.svg",
    keyboardColor: "#2563eb",
  },
  [SkillNames.PREMIERE_PRO]: {
    id: 19,
    name: "premiere-pro",
    label: "Premiere Pro",
    shortDescription: "Montage vidéo.",
    color: "#7c3aed",
    icon: "/assets/keyboard/logos/text-premiere-pro.svg",
    keyboardIcon: "/assets/keyboard/logos/text-premiere-pro.svg",
    keyboardColor: "#7c3aed",
  },
  [SkillNames.REACT]: {
    id: 20,
    name: "react",
    label: "React",
    shortDescription: "Applications web interactives.",
    color: "#0891b2",
    icon: "/assets/keyboard/logos/text-react.svg",
    keyboardIcon: "/assets/keyboard/logos/text-react.svg",
    keyboardColor: "#0891b2",
  },
  [SkillNames.PHP]: {
    id: 21,
    name: "php",
    label: "PHP",
    shortDescription: "Développement de plateformes LMS.",
    color: "#4f46e5",
    icon: "/assets/keyboard/logos/text-php.svg",
    keyboardIcon: "/assets/keyboard/logos/text-php.svg",
    keyboardColor: "#4f46e5",
  },
  [SkillNames.JAVASCRIPT]: {
    id: 22,
    name: "javascript",
    label: "JavaScript",
    shortDescription: "Interactivité web.",
    color: "#ca8a04",
    icon: "/assets/keyboard/logos/text-javascript.svg",
    keyboardIcon: "/assets/keyboard/logos/text-javascript.svg",
    keyboardColor: "#ca8a04",
  },
  [SkillNames.HTML]: {
    id: 23,
    name: "html",
    label: "HTML",
    shortDescription: "Structure des pages web.",
    color: "#ea580c",
    icon: "/assets/keyboard/logos/text-html.svg",
    keyboardIcon: "/assets/keyboard/logos/text-html.svg",
    keyboardColor: "#ea580c",
  },
  [SkillNames.CSS]: {
    id: 24,
    name: "css",
    label: "CSS",
    shortDescription: "Mise en forme des pages web.",
    color: "#0284c7",
    icon: "/assets/keyboard/logos/text-css.svg",
    keyboardIcon: "/assets/keyboard/logos/text-css.svg",
    keyboardColor: "#0284c7",
  },
};

export const SKILL_GROUPS = [
  {
    title: "Outils",
    skills: [
      SkillNames.STORYLINE,
      SkillNames.RISE_360,
      SkillNames.GENIALLY,
      SkillNames.H5P,
    ],
  },
  {
    title: "Plateformes",
    skills: [
      SkillNames.MOODLE,
      SkillNames.GOOGLE_CLASSROOM,
      SkillNames.CANVAS,
    ],
  },
  {
    title: "Design",
    skills: [
      SkillNames.CANVA,
      SkillNames.ADOBE_EXPRESS,
      SkillNames.FIGMA,
      SkillNames.AFTER_EFFECTS,
    ],
  },
  {
    title: "Méthodes",
    skills: [
      SkillNames.ADDIE,
      SkillNames.BLOOM,
      SkillNames.COI,
      SkillNames.KOLB,
      SkillNames.STORYTELLING,
    ],
  },
  {
    title: "Compléments",
    skills: [
      SkillNames.NOTION,
      SkillNames.GOOGLE_WORKSPACE,
      SkillNames.PREMIERE_PRO,
      SkillNames.REACT,
      SkillNames.PHP,
      SkillNames.JAVASCRIPT,
      SkillNames.HTML,
      SkillNames.CSS,
    ],
  },
] as const;

export type Education = {
  id: number;
  degree: string;
  institution: string;
};

export const EDUCATION: Education[] = [
  {
    id: 1,
    degree: "Master, Ingénierie Techno-Pédagogique et Innovation",
    institution: "Faculté des Sciences de l'Éducation",
  },
  {
    id: 2,
    degree: "Licence d'éducation en informatique",
    institution: "ENS Marrakech",
  },
];

export type Experience = {
  id: number;
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Juil. 2026", end: "Sept. 2026" }],
    title: "Stagiaire Ingénieur Pédagogique / Digital Learning",
    company: "Web4Jobs · Casablanca, à distance",
    description: [
      "Structuration de contenus techniques et scientifiques pour un parcours de formation professionnelle de 40 heures.",
      "Conception de supports pédagogiques et interactifs avec Articulate Storyline 360 et Rise 360.",
    ],
    skills: [SkillNames.STORYLINE, SkillNames.RISE_360],
  },
  {
    id: 2,
    periods: [{ start: "Juil. 2026", end: "Août 2026" }],
    title: "Cadre Pédagogique (stagiaire)",
    company: "Perform Up · Rabat",
    description: [
      "Digitalisation de 6 modules présentiels en parcours asynchrones (12 capsules vidéo, 30 quiz) pour 80 apprenants.",
      "Conception et médiatisation de ressources e-learning sur Articulate 360, Genially, Canva et Moodle.",
      "Adaptation des contenus pédagogiques aux exigences de l’apprentissage à distance.",
    ],
    skills: [SkillNames.STORYLINE, SkillNames.GENIALLY, SkillNames.CANVA, SkillNames.MOODLE],
  },
  {
    id: 3,
    periods: [{ start: "Mars 2026", end: "Juin 2026" }],
    title: "Stagiaire Ingénieur Technopédagogique",
    company: "DRPN, Ministère de l’Éducation · Rabat",
    description: [
      "Conception de ressources sur les compétences numériques et l’usage professionnel de l’IA.",
      "Intégration, vérification et amélioration de contenus sur une plateforme de formation.",
    ],
    skills: [],
  },
  {
    id: 4,
    periods: [{ start: "Sept. 2025", end: "Janv. 2026" }],
    title: "Stagiaire Ingénieur Pédagogique",
    company: "My Look Travaux · Errachidia, télétravail",
    description: [
      "Analyse des besoins auprès des experts métiers et définition des objectifs pédagogiques.",
      "Scénarisation et structuration de parcours asynchrones adaptés aux profils des apprenants.",
      "Évaluation de l’efficacité des modules et amélioration continue des dispositifs.",
    ],
    skills: [],
  },
];

export const themeDisclaimers = {
  light: [
    "Mode clair activé. Préparez-vous pour une luminosité maximale.",
    "Le mode clair est prêt. Vos yeux sont-ils prêts ?",
  ],
  dark: [
    "Mode sombre activé. Bienvenue dans les ombres.",
    "Retour au mode sombre. Le contraste est plus doux pour les yeux.",
  ],
};