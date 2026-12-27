// Données fictives du mode démo. Modifiez librement, puis relancez `pnpm dev:demo`.

/** Date relative à aujourd'hui, pour que les événements restent « à venir ». */
function day(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d;
}
const isoDate = (offset) => day(offset).toISOString().split("T")[0];
const longDate = (offset) =>
  day(offset).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

/** Image de remplacement générée, sans fichier ni réseau. */
function image(label, color = "#2F4BB3", width = 1200, height = 675) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="${color}"/><text x="50%" y="50%" fill="#fff" font-family="sans-serif" font-size="${Math.round(width / 16)}" font-weight="700" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
const BLUE = "#2F4BB3";
const RED = "#B3322F";
const NAVY = "#1E2633";
const colors = [BLUE, RED, NAVY];
const portrait = (initials, i) => image(initials, colors[i % 3], 400, 400);
const map = (query) => `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

const PHOTOS = ["adoration", "jeunes", "choeur", "louange", "bible", "musiciens"].map((n) => `/photos/${n}.webp`);

const structures = [
  { slug: "jad", id_sigle: "JAD", full_name: "Jeunesse des Assemblées de Dieu", public_cible: "Adolescents et jeunes", rendez_vous: "Samedi · 15h00", description: "La structure de la jeunesse de l'église : elle rassemble, forme et accompagne les jeunes dans leur marche avec Dieu.", mission: "Elle organise les rencontres des jeunes, le camp biblique annuel et les sorties d'évangélisation." },
  // Comme sur le vrai site aujourd'hui : rien n'est encore saisi pour le MHEB.
  { slug: "mheb", id_sigle: "MHEB", full_name: "Signification à compléter", public_cible: "À préciser", rendez_vous: "Jour & heure à préciser", description: "Présentation de la structure MHEB à compléter.", mission: "Mission à compléter.", vide: true },
  { slug: "asc", id_sigle: "ASC", full_name: "Association des Servantes de Christ", public_cible: "Femmes de l'église", rendez_vous: "Mercredi · 16h00 (fictif)", description: "La structure des femmes de l'église : un cadre pour s'exprimer, agir et grandir ensemble dans la foi.", mission: "Accompagner les femmes et les jeunes filles pour qu'elles s'épanouissent dans leur foi et dans leur service." },
  { slug: "denad", id_sigle: "DENAD", full_name: "Département National des Enfants et des Adolescents", public_cible: "Enfants et adolescents, jusqu'à 17 ans", rendez_vous: "Dimanche · 9h00 (fictif)", description: "La structure des enfants et des adolescents de l'église, de la petite enfance jusqu'à 17 ans.", mission: "Encadrer les plus jeunes dans leur vie spirituelle et leur faire découvrir la Parole de Dieu." },
];
const remplies = structures.filter((s) => !s.vide);

/** Commencé il y a une heure, à l'heure de Ouagadougou (UTC). */
function programmeEnCours() {
  const hour = (offset) => new Date(Date.now() + offset * 3_600_000).toISOString().slice(11, 16).replace(":", "h");
  const weekday = new Date(Date.now() - 3_600_000).toLocaleDateString("fr-FR", { weekday: "long", timeZone: "UTC" });
  return { day: weekday[0].toUpperCase() + weekday.slice(1), title: "Culte de démonstration", hours: `${hour(-1)} – ${hour(1)}` };
}

export const tables = {
  annonces: [
    { text: "Annonce fictive : grande soirée d'évangélisation samedi à 15h.", date: "il y a 1 jour" },
    { text: "Annonce fictive : culte d'action de grâces dimanche prochain.", date: "il y a 3 jours" },
    { text: "Annonce fictive : inscriptions ouvertes pour le camp biblique des jeunes.", date: "il y a 5 jours" },
  ].map((a, i) => ({ id: `annonce-${i}`, active: true, created_at: isoDate(-i), ...a })),

  hero_image: [
    { id: "hero", url: "/A_la_Une/juillet_pray.png", caption: "Mois de prière", created_at: isoDate(0) },
  ],

  // Fonction : un programme « en cours » est recalculé à chaque appel.
  programme: () => [
    ...(process.env.DEMO_PROGRAMME === "0" ? [] : [programmeEnCours()]),
    { day: "Mardi", title: "Étude biblique", hours: "19h00 – 20h30" },
    { day: "Mercredi", title: "Prière d'intercession", hours: "À partir de 9h30" },
    { day: "Jeudi", title: "Prière d'édification", hours: "19h00 – 21h00" },
    { day: "Dimanche", title: "Culte en français", hours: "07h30 – 10h00" },
  ].map((p, i) => ({ id: `programme-${i}`, ordre: i, ...p })),

  evenements: [
    { title: "Évangélisation de quartier", description: "Terrain de Yamtenga · 15h00", date: isoDate(5), tag: "Évangélisation", tag_accent: "red" },
    { title: "Culte d'action de grâces", description: "À l'issue du culte de dimanche", date: isoDate(12), tag: "Action de grâces", tag_accent: "blue" },
    { title: "Bénédiction nuptiale", description: "Temple principal · 10h00", date: isoDate(20), tag: "Mariage", tag_accent: "navy" },
    { title: "Camp biblique des jeunes", description: "Une semaine de formation", date: isoDate(40), tag: "Jeunesse", tag_accent: "blue" },
  ].map((e, i) => ({ id: `evenement-${i}`, ...e })),

  pasteurs: [
    { name: "Prénom NOM 1", role: "Pasteur principal", description: "Conduit l'église et préside les cultes (texte fictif)." },
    { name: "Prénom NOM 2", role: "Pasteur adjoint", description: "Accompagne les structures et les groupes (texte fictif)." },
    { name: "Prénom NOM 3", role: "Pasteur", description: "Responsable de l'enseignement (texte fictif)." },
    // Sans photo, pour voir l'image de remplacement du site.
    { name: "Prénom NOM 4", role: "Pasteur", description: "Responsable de la prière (texte fictif).", photo: null },
  ].map((p, i) => ({ id: `pasteur-${i}`, ordre: i, created_at: isoDate(0), photo: portrait(`P${i + 1}`, i), ...p })),

  // Vides : le site montre alors les vraies maquettes et la vraie photo du chantier.
  temple_image: [],
  chantier_photos: [],

  infos_contact: [
    {
      id: "contact",
      adresse: "Quartier Yamtenga, Ouagadougou, Burkina Faso",
      telephone: "+226 00 00 00 00 (fictif)",
      facebook: "https://www.facebook.com",
      youtube: "https://www.youtube.com",
      tiktok: "https://www.tiktok.com",
      horaires: "Lundi – vendredi : 9h00 – 17h00\nSamedi : 9h00 – 12h00",
    },
  ],

  localisations: [
    { type: "principal", label: "Temple principal (démo)", adresse: "Yamtenga, Ouagadougou", iframe_url: map("Yamtenga, Ouagadougou") },
    { type: "annexe", label: "Annexe 1 (démo)", adresse: "Adresse fictive", iframe_url: map("Ouagadougou") },
    { type: "annexe", label: "Annexe 2 (démo)", adresse: "Adresse fictive", iframe_url: map("Ouagadougou") },
  ].map((l, i) => ({ id: `localisation-${i}`, ordre: i, ...l })),

  structures: structures.map((s, i) => ({
    id: s.slug,
    ...s,
    photo_principale: s.vide ? null : PHOTOS[(i + 1) % 6],
    photo_bureau: s.vide ? null : PHOTOS[(i + 2) % 6],
  })),

  structure_activites: remplies.flatMap((s) => [
    { type: "upcoming", title: "Rencontre hebdomadaire", date: s.rendez_vous, description: "Louange, enseignement et partage." },
    { type: "upcoming", title: "Sortie d'évangélisation", date: longDate(14), description: "Programme spécial dans le quartier." },
    // Marquée « à venir » mais déjà passée : elle doit s'afficher dans les souvenirs.
    { type: "upcoming", title: "Journée portes ouvertes", date: longDate(-20), description: "Une journée de rencontre avec les familles du quartier." },
    { type: "past", title: "Retraite annuelle", date: longDate(-60), description: "Un temps fort de communion." },
  ].map((a, i) => ({ id: `${s.slug}-activite-${i}`, structure_slug: s.slug, ordre: i, photo: PHOTOS[(i + 3) % 6], ...a }))),

  structure_bureau: remplies.flatMap((s) => [
    { role: "Responsable", mission: "Coordonne la structure." },
    { role: "Secrétaire", mission: "Organise les rencontres." },
    { role: "Trésorier(ère)", mission: "Gère les finances." },
  ].map((m, i) => ({ id: `${s.slug}-bureau-${i}`, structure_slug: s.slug, ordre: i, nom: `Prénom NOM ${i + 1}`, photo: portrait(m.role[0], i), ...m }))),

  structure_galerie: remplies.flatMap((s) =>
    Array.from({ length: 6 }, (_, i) => ({
      id: `${s.slug}-galerie-${i}`, structure_slug: s.slug, ordre: i, url: PHOTOS[i],
    }))),
};

const playlist = (prefix, title, thumbnail) =>
  Array.from({ length: 4 }, (_, i) => ({
    id: `demo-${prefix}-${i}`,
    title: `${title} — ${longDate(-7 * (i + 1))}`,
    publishedAt: day(-7 * (i + 1)).toISOString(),
    duration: `PT1H${10 + i * 5}M`,
    thumbnail,
  }));

// Les identifiants sont ceux des playlists de app/api/youtube/route.ts.
export const youtubePlaylists = {
  PLZQId5viBilA: playlist("culte", "Culte du dimanche", "/photos/adoration.webp"),
  PLW7583L8vUEc: playlist("louange", "Louange et adoration", "/photos/louange.webp"),
  PLYNdK2z5pYzY: playlist("etude", "Étude biblique", "/photos/bible.webp"),
  PLOI8TP0FOde4: playlist("priere", "Mois de prière", "/photos/musiciens.webp"),
};

export const facebookVideos = [
  "Enseignement : la foi", "Enseignement : la famille", "Enseignement : le service",
  "Baptêmes au temple", "Témoignages",
].map((title, i) => ({
  id: `demo-fb-${i}`, title, description: "Vidéo fictive", picture: image(title, colors[i % 3], 640, 360),
}));

// Publications Facebook lues par « Pain quotidien » : un passage et une étude longs.
export const facebookPosts = [
  {
    id: "demo-post-verset",
    message: `VERSET CALENDAIRE
[1] L'Éternel est mon berger : je ne manquerai de rien.
[2] Il me fait reposer dans de verts pâturages, il me dirige près des eaux paisibles.
[3] Il restaure mon âme, il me conduit dans les sentiers de la justice, à cause de son nom.
[4] Quand je marche dans la vallée de l'ombre de la mort, je ne crains aucun mal, car tu es avec moi : ta houlette et ton bâton me rassurent.
[5] Tu dresses devant moi une table, en face de mes adversaires ; tu oins d'huile ma tête, et ma coupe déborde.
[6] Oui, le bonheur et la grâce m'accompagneront tous les jours de ma vie, et j'habiterai dans la maison de l'Éternel jusqu'à la fin de mes jours.
Psaume 23:1-6
LSG
https://bible.com/bible/93/psa.23.1-6.LSG`,
  },
  {
    id: "demo-post-etude",
    message: ["ÉTUDE THÉMATIQUE", "« L'Éternel est mon berger. » (Psaume 23. 1)", "Conduits par le bon berger",
      ...Array.from({ length: 7 }, (_, i) => `Paragraphe fictif ${i + 1}. Ce texte de démonstration sert à vérifier la lecture d'une étude longue : la largeur des lignes, l'espace entre les paragraphes et le défilement du panneau, sur ordinateur comme sur téléphone. Il est volontairement étendu pour ressembler à une vraie publication.`),
      "https://editeurbpc.com"].join("\n"),
  },
  { id: "demo-post-guide", message: "Guide annuel du lecteur de la Bible\nPsaumes 46 – 50" },
];
