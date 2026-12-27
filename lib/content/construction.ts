/** Numéro Orange Money de l'église, affiché et copié sur la page Projet. */
export const orangeMoney = { display: "76 54 01 24", digits: "76540124" };

export type Photo = { url: string; caption: string };

const vue = (name: string, caption: string): Photo => ({ url: `/projet/vues/${name}.webp`, caption });

/** Vue principale : en-tête de la page Projet et accueil. */
export const facade = { url: "/projet/vues/facade.webp", alt: "Vue 3D du nouveau temple : la façade et ses deux grandes croix lumineuses" };

/** Images tirées de la visite 3D, puis les premières maquettes. */
export const vues: Photo[] = [
  vue("arrivee", "L'arrivée au temple"),
  vue("parvis", "Le parvis et ses marches"),
  vue("allee", "L'allée centrale"),
  vue("scene", "La chaire et l'estrade"),
  vue("assemblee", "La salle, vue depuis l'estrade"),
  vue("tribune", "La tribune, à l'étage"),
  vue("musiciens", "L'espace des musiciens"),
  vue("choeur", "Les places à côté de l'estrade"),
  vue("aile", "La façade latérale"),
  vue("entree-laterale", "Une entrée latérale"),
  vue("escalier", "L'arrière et son escalier"),
  { url: "/projet/maquette-facade.webp", caption: "Première maquette, de face" },
  { url: "/projet/maquette-cote.webp", caption: "Première maquette, de côté" },
];

export const videos = {
  temple: { src: "/videos/nouveau-temple.mp4", poster: "/projet/vues/facade.webp", title: "Visite du futur temple", duration: "6 min 18" },
  formation: { src: "/videos/centre-de-formation.mp4", poster: "/projet/vues/formation.webp", title: "Le centre de formation", duration: "30 s" },
};

/**
 * Photos du chantier, les plus récentes en premier. Déposer le fichier dans
 * public/projet/chantier/ et ajouter une ligne ici, ou passer par le dashboard (Construction).
 */
const photo = (name: string, caption: string): Photo => ({ url: `/projet/chantier/${name}.webp`, caption });

export const chantier: Photo[] = [
  photo("ensemble", "Le plan du temple se dessine au sol"),
  photo("parvis", "Au premier plan, le demi-cercle du futur parvis"),
  photo("vue-aerienne", "Les ferraillages des poteaux"),
  photo("trace", "Les murets marquent le contour du bâtiment"),
  photo("remblai", "La terre de remblai, déjà livrée"),
  photo("terrain-face", "Le chantier, vu depuis l'entrée du temple"),
  photo("poteaux", "Les rangées de poteaux de la grande salle"),
  photo("quartier", "Le chantier, au cœur du quartier"),
  photo("remblai-large", "Le fond du terrain"),
  photo("trace-large", "Toute la surface du futur temple"),
];

/** À mettre à jour à mesure que le chantier avance. */
export const etapes = [
  { label: "Fondations", detail: "Le contour du bâtiment est tracé, les poteaux sortent de terre et le remblai est sur place.", status: "current" },
  { label: "Élévation des murs", detail: "Prochaine étape, une fois les fondations terminées.", status: "upcoming" },
  { label: "Toiture et finitions", detail: "La dernière étape avant d'ouvrir les portes.", status: "upcoming" },
] as const;
