const config = {
  title: "Amine Jabbour | Ingénieur pédagogique",
  description: {
    long: "Portfolio d'Amine Jabbour, ingénieur pédagogique spécialisé dans la conception e-learning.",
    short: "Ingénieur pédagogique, conception e-learning.",
  },
  keywords: [
    "Amine Jabbour",
    "ingénieur pédagogique",
    "conception e-learning",
    "e-learning",
    "Moodle",
    "Articulate Storyline",
  ],
  author: "Amine Jabbour",
  tagline: "Ingénieur pédagogique, conception e-learning",
  email: "jabbouramine99@gmail.com",
  phone: "+212 633-321260",
  location: "Maroc",
  languages: ["Français", "Arabe", "Anglais"],
  // À FAIRE — remplacer par l'URL publique du portfolio.
  site: "http://localhost:3000",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
};
export { config };
