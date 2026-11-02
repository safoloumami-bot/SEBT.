// Générateur de site « IA » simulé. Il lit la description, devine le secteur, le nom et la
// ville, puis compose un site. En production, cette fonction est remplacée par un appel à un
// modèle (ex. API Claude) qui renvoie la même structure JSON : l'interface ne change pas.

export interface SectionSite {
  type: "services" | "apropos" | "tarifs" | "contact" | "horaires" | "galerie" | "chiffres";
  titre: string;
  texte?: string;
  items?: { titre: string; texte?: string; prix?: string }[];
}

export interface SiteGenere {
  nom: string;
  secteur: string;
  ville?: string;
  palette: { fond: string; texte: string; accent: string; doux: string };
  police: "serif" | "sans";
  hero: { surtitre: string; titre: string; sousTitre: string; cta: string };
  sections: SectionSite[];
}

interface Modele {
  cle: string;
  motsCles: string[];
  nomParDefaut: string;
  palette: SiteGenere["palette"];
  police: SiteGenere["police"];
  hero: (nom: string, ville?: string) => SiteGenere["hero"];
  sections: (nom: string, ville?: string) => SectionSite[];
}

const dansVille = (v?: string) => (v ? ` à ${v}` : "");

const modeles: Modele[] = [
  {
    cle: "Boulangerie",
    motsCles: ["boulangerie", "boulanger", "pâtisserie", "patisserie", "viennoiserie", "pain"],
    nomParDefaut: "Au Pain Doré",
    palette: { fond: "#fbf6ee", texte: "#2e2014", accent: "#b8642a", doux: "#f2e6d4" },
    police: "serif",
    hero: (n, v) => ({ surtitre: `Artisan boulanger${dansVille(v)}`, titre: `${n}, pétri à la main chaque matin`, sousTitre: "Pains au levain, viennoiseries pur beurre et pâtisseries de saison. Commandez la veille, retirez le matin.", cta: "Commander en ligne" }),
    sections: () => [
      { type: "tarifs", titre: "Nos incontournables", items: [{ titre: "Tradition au levain", prix: "1,40 €" }, { titre: "Croissant pur beurre", prix: "1,20 €" }, { titre: "Pain de campagne 800 g", prix: "4,20 €" }, { titre: "Tarte aux fruits de saison", prix: "3,80 €" }] },
      { type: "horaires", titre: "Horaires", items: [{ titre: "Mardi – Samedi", texte: "6h30 – 19h30" }, { titre: "Dimanche", texte: "7h – 13h" }, { titre: "Lundi", texte: "Fermé" }] },
      { type: "apropos", titre: "Le fournil", texte: "Farines locales, levain naturel et fermentation lente : nous prenons le temps qu'il faut pour un pain qui se garde et qui a du goût." },
      { type: "contact", titre: "Passer nous voir" },
    ],
  },
  {
    cle: "Restauration",
    motsCles: ["restaurant", "bistrot", "brasserie", "café", "cafe", "boulangerie", "pâtisserie", "patisserie", "pizzeria", "traiteur", "cuisine", "food"],
    nomParDefaut: "La Table du Marché",
    palette: { fond: "#fbf5ec", texte: "#2b1d14", accent: "#c2512b", doux: "#f1e2cf" },
    police: "serif",
    hero: (n, v) => ({ surtitre: `Cuisine de saison${dansVille(v)}`, titre: `${n}, le goût du vrai`, sousTitre: "Des produits locaux, une carte qui change avec le marché et une équipe qui aime recevoir.", cta: "Réserver une table" }),
    sections: () => [
      { type: "services", titre: "La carte du moment", items: [
        { titre: "Velouté de potimarron, noisettes torréfiées", prix: "9 €" },
        { titre: "Magret rôti, purée de céleri, jus corsé", prix: "24 €" },
        { titre: "Tarte fine aux pommes, crème crue", prix: "8 €" },
      ] },
      { type: "horaires", titre: "Horaires", items: [{ titre: "Mardi – Samedi", texte: "12h – 14h · 19h – 22h" }, { titre: "Dimanche", texte: "12h – 15h" }, { titre: "Lundi", texte: "Fermé" }] },
      { type: "apropos", titre: "Notre histoire", texte: "Tout a commencé par l'envie de cuisiner simplement les produits des fermes voisines. Chaque matin, le chef compose la carte selon les arrivages." },
      { type: "contact", titre: "Nous trouver" },
    ],
  },
  {
    cle: "Beauté & bien-être",
    motsCles: ["coiffure", "coiffeur", "salon", "beauté", "beaute", "esthétique", "esthetique", "spa", "massage", "barbier", "ongles", "onglerie"],
    nomParDefaut: "Atelier Lumière",
    palette: { fond: "#faf6f4", texte: "#2a2224", accent: "#b06a7a", doux: "#f1e4e6" },
    police: "serif",
    hero: (n, v) => ({ surtitre: `Salon${dansVille(v)}`, titre: `Prenez soin de vous chez ${n}`, sousTitre: "Coupes, couleurs et soins sur mesure, dans un lieu calme pensé pour vous.", cta: "Prendre rendez-vous" }),
    sections: () => [
      { type: "tarifs", titre: "Prestations", items: [{ titre: "Coupe & brushing", prix: "45 €" }, { titre: "Couleur végétale", prix: "65 €" }, { titre: "Soin profond", prix: "30 €" }, { titre: "Barbe", prix: "20 €" }] },
      { type: "apropos", titre: "L'atelier", texte: "Une équipe formée aux dernières techniques et des produits choisis pour leur respect du cheveu et de la peau." },
      { type: "horaires", titre: "Horaires", items: [{ titre: "Mardi – Vendredi", texte: "9h – 19h" }, { titre: "Samedi", texte: "9h – 17h" }] },
      { type: "contact", titre: "Rendez-vous" },
    ],
  },
  {
    cle: "Artisan",
    motsCles: ["plombier", "électricien", "electricien", "menuisier", "artisan", "maçon", "macon", "peintre", "couvreur", "chauffagiste", "rénovation", "renovation", "bâtiment", "batiment", "paysagiste", "jardinier", "nettoyage", "propreté"],
    nomParDefaut: "Durand & Fils",
    palette: { fond: "#f6f7f4", texte: "#1b2420", accent: "#e0782f", doux: "#e7ebe4" },
    police: "sans",
    hero: (n, v) => ({ surtitre: `Artisan qualifié${dansVille(v)}`, titre: `${n} : un travail soigné, des délais tenus`, sousTitre: "Devis gratuit sous 48 h, intervention rapide et garantie décennale.", cta: "Demander un devis" }),
    sections: () => [
      { type: "services", titre: "Nos services", items: [{ titre: "Dépannage", texte: "Intervention en moins de 24 h." }, { titre: "Installation", texte: "Du conseil à la mise en service." }, { titre: "Rénovation", texte: "Mise aux normes et modernisation." }] },
      { type: "chiffres", titre: "En quelques chiffres", items: [{ titre: "20 ans", texte: "d'expérience" }, { titre: "48 h", texte: "pour un devis" }, { titre: "10 ans", texte: "de garantie" }] },
      { type: "galerie", titre: "Réalisations récentes" },
      { type: "contact", titre: "Parlons de votre projet" },
    ],
  },
  {
    cle: "Coaching & sport",
    motsCles: ["coach", "coaching", "sport", "fitness", "yoga", "pilates", "musculation", "nutrition", "running", "personal trainer"],
    nomParDefaut: "Élan Coaching",
    palette: { fond: "#0f1412", texte: "#f1f4f0", accent: "#c6f432", doux: "#1d2622" },
    police: "sans",
    hero: (n, v) => ({ surtitre: `Coaching${dansVille(v)} et en ligne`, titre: "Devenez la version la plus forte de vous-même", sousTitre: `${n} vous accompagne avec des programmes adaptés à votre niveau, votre emploi du temps et vos objectifs.`, cta: "Séance découverte offerte" }),
    sections: () => [
      { type: "tarifs", titre: "Formules", items: [{ titre: "Séance individuelle", prix: "50 €" }, { titre: "Pack 10 séances", prix: "420 €" }, { titre: "Suivi en ligne mensuel", prix: "79 €" }] },
      { type: "services", titre: "Méthode", items: [{ titre: "Bilan", texte: "On mesure, on écoute, on fixe le cap." }, { titre: "Programme", texte: "Un plan clair, semaine par semaine." }, { titre: "Suivi", texte: "Ajustements et motivation en continu." }] },
      { type: "contact", titre: "On commence quand ?" },
    ],
  },
  {
    cle: "Boutique en ligne",
    motsCles: ["boutique", "e-commerce", "ecommerce", "vente", "vendre", "produits", "shop", "magasin", "bijoux", "vêtements", "vetements", "cosmétiques", "cosmetiques", "créations", "creations"],
    nomParDefaut: "Maison Sable",
    palette: { fond: "#f7f4ee", texte: "#1f1b16", accent: "#2f5d50", doux: "#ebe5d9" },
    police: "serif",
    hero: (n) => ({ surtitre: "Nouvelle collection", titre: `${n}, des pièces faites pour durer`, sousTitre: "Fabriqué en petites séries, expédié sous 48 h, retours gratuits pendant 30 jours.", cta: "Découvrir la boutique" }),
    sections: () => [
      { type: "galerie", titre: "Meilleures ventes", items: [{ titre: "Sac cabas lin", prix: "59 €" }, { titre: "Bougie ambre", prix: "28 €" }, { titre: "Carnet relié main", prix: "19 €" }, { titre: "Mug grès", prix: "24 €" }] },
      { type: "chiffres", titre: "Nos engagements", items: [{ titre: "48 h", texte: "expédition" }, { titre: "30 j", texte: "retours gratuits" }, { titre: "100 %", texte: "paiement sécurisé" }] },
      { type: "contact", titre: "Une question ?" },
    ],
  },
  {
    cle: "Portfolio",
    motsCles: ["photographe", "photo", "portfolio", "designer", "graphiste", "illustrateur", "architecte", "artiste", "vidéaste", "videaste", "développeur", "developpeur", "freelance"],
    nomParDefaut: "Studio Clair",
    palette: { fond: "#ffffff", texte: "#111111", accent: "#3b5bdb", doux: "#f1f2f6" },
    police: "sans",
    hero: (n, v) => ({ surtitre: `Portfolio${dansVille(v)}`, titre: `${n}`, sousTitre: "Des projets visuels pensés avec soin, du premier croquis à la livraison finale.", cta: "Voir les projets" }),
    sections: () => [
      { type: "galerie", titre: "Projets sélectionnés", items: [{ titre: "Identité — Café Orme" }, { titre: "Édition — Revue Strates" }, { titre: "Web — Atelier Nord" }, { titre: "Photo — Série Littoral" }] },
      { type: "apropos", titre: "À propos", texte: "Indépendant depuis 8 ans, je travaille avec des marques, des studios et des institutions culturelles." },
      { type: "contact", titre: "Travaillons ensemble" },
    ],
  },
  {
    cle: "Conseil",
    motsCles: ["avocat", "cabinet", "conseil", "consultant", "comptable", "expert", "notaire", "agence", "immobilier", "assurance", "formation"],
    nomParDefaut: "Cabinet Valmont",
    palette: { fond: "#f5f6f8", texte: "#14213d", accent: "#b08d57", doux: "#e6e9ef" },
    police: "serif",
    hero: (n, v) => ({ surtitre: `Cabinet${dansVille(v)}`, titre: "Un accompagnement clair, des décisions sereines", sousTitre: `${n} conseille entreprises et particuliers avec rigueur et disponibilité.`, cta: "Prendre contact" }),
    sections: () => [
      { type: "services", titre: "Domaines d'intervention", items: [{ titre: "Entreprises", texte: "Création, contrats, gouvernance." }, { titre: "Particuliers", texte: "Patrimoine, famille, immobilier." }, { titre: "Contentieux", texte: "Négociation et représentation." }] },
      { type: "chiffres", titre: "Le cabinet", items: [{ titre: "15 ans", texte: "d'exercice" }, { titre: "24 h", texte: "pour un premier retour" }, { titre: "4", texte: "associés" }] },
      { type: "contact", titre: "Premier rendez-vous" },
    ],
  },
];

const modeleDefaut: Modele = {
  cle: "Entreprise",
  motsCles: [],
  nomParDefaut: "Nouvelle Vague",
  palette: { fond: "#f8faf9", texte: "#0e1513", accent: "#14c79a", doux: "#e3f1ec" },
  police: "sans",
  hero: (n, v) => ({ surtitre: `Bienvenue${dansVille(v)}`, titre: `${n}, simplement mieux`, sousTitre: "Nous aidons nos clients à aller plus vite, avec un service humain et des résultats mesurables.", cta: "Nous contacter" }),
  sections: () => [
    { type: "services", titre: "Ce que nous faisons", items: [{ titre: "Conseil", texte: "Comprendre votre besoin." }, { titre: "Réalisation", texte: "Livrer vite et bien." }, { titre: "Suivi", texte: "Rester à vos côtés." }] },
    { type: "apropos", titre: "Qui sommes-nous ?", texte: "Une équipe à taille humaine, passionnée par son métier et attachée à la qualité." },
    { type: "contact", titre: "Contact" },
  ],
};

function majuscule(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function extraireNom(texte: string): string | undefined {
  const guillemets = texte.match(/[«"“']\s*([^»"”']{2,40})\s*[»"”']/);
  if (guillemets?.[1]) return guillemets[1].trim();
  const appele = texte.match(/(?:appel[ée]e?s?|nomm[ée]e?s?|s'appelle|qui s'appelle)\s+([A-ZÀ-Ÿ][\wÀ-ÿ'&-]*(?:\s+[A-ZÀ-Ÿ&][\wÀ-ÿ'&-]*){0,3})/);
  if (appele?.[1]) return appele[1].trim();
  return undefined;
}

function extraireVille(texte: string): string | undefined {
  const m = texte.match(/\b(?:à|a|sur|près de|pres de)\s+([A-ZÀ-Ÿ][a-zà-ÿ'-]+(?:[- ](?:sur|en|le|la|les|de)?[- ]?[A-ZÀ-Ÿ][a-zà-ÿ'-]+)*)/);
  return m?.[1];
}

const couleurs: Record<string, string> = {
  bleu: "#2f6fdb", rouge: "#d64545", vert: "#2f9e6a", jaune: "#e0b100", orange: "#e0782f",
  violet: "#7b5bd6", rose: "#d65b9a", noir: "#111111", turquoise: "#14b8a6", marron: "#8b5a3c", doré: "#b08d57", dore: "#b08d57",
};

export function genererSite(description: string): SiteGenere {
  const d = description.toLowerCase();
  const modele = modeles.find((m) => m.motsCles.some((k) => d.includes(k))) ?? modeleDefaut;
  const nom = extraireNom(description) ?? modele.nomParDefaut;
  const ville = extraireVille(description);
  const site: SiteGenere = {
    nom,
    secteur: modele.cle,
    ville,
    palette: { ...modele.palette },
    police: modele.police,
    hero: modele.hero(nom, ville),
    sections: modele.sections(nom, ville),
  };
  for (const [mot, hex] of Object.entries(couleurs)) {
    if (d.includes(mot)) site.palette.accent = hex;
  }
  if (/sombre|dark|nuit/.test(d)) site.palette = { fond: "#111614", texte: "#eef2ef", accent: site.palette.accent, doux: "#1e2522" };
  return site;
}

// Modifications par chat. Renvoie le site modifié et une réponse à afficher.
export function modifierSite(site: SiteGenere, demande: string): { site: SiteGenere; reponse: string } {
  const d = demande.toLowerCase();
  const s: SiteGenere = structuredClone(site);

  for (const [mot, hex] of Object.entries(couleurs)) {
    if (d.includes(mot)) {
      s.palette.accent = hex;
      return { site: s, reponse: `C'est fait : la couleur principale est maintenant ${mot}. Boutons, liens et titres ont été mis à jour.` };
    }
  }
  if (/sombre|dark|nuit/.test(d)) {
    s.palette = { fond: "#111614", texte: "#eef2ef", accent: s.palette.accent, doux: "#1e2522" };
    return { site: s, reponse: "Passage en thème sombre effectué, en gardant votre couleur d'accent." };
  }
  if (/clair|light/.test(d)) {
    s.palette = { fond: "#fbfaf6", texte: "#14181a", accent: s.palette.accent, doux: "#eeece4" };
    return { site: s, reponse: "Thème clair appliqué." };
  }
  const titre = demande.match(/titre\s*(?:en|:|par|à)?\s*[«"“]?([^»"”]+)[»"”]?/i);
  if (titre?.[1] && !/section/.test(d)) {
    s.hero.titre = titre[1].trim();
    return { site: s, reponse: `Nouveau titre principal : « ${s.hero.titre} ».` };
  }
  if (/tarif|prix/.test(d)) {
    s.sections.splice(Math.max(0, s.sections.length - 1), 0, { type: "tarifs", titre: "Tarifs", items: [{ titre: "Formule découverte", prix: "29 €" }, { titre: "Formule complète", prix: "79 €" }, { titre: "Sur mesure", prix: "Sur devis" }] });
    return { site: s, reponse: "J'ai ajouté une section Tarifs avec trois formules, juste avant le contact. Cliquez sur un prix pour le modifier." };
  }
  if (/horaire/.test(d)) {
    s.sections.splice(Math.max(0, s.sections.length - 1), 0, { type: "horaires", titre: "Horaires", items: [{ titre: "Lundi – Vendredi", texte: "9h – 18h" }, { titre: "Samedi", texte: "10h – 16h" }] });
    return { site: s, reponse: "Section Horaires ajoutée." };
  }
  if (/galerie|photo|réalisation|realisation/.test(d)) {
    s.sections.splice(1, 0, { type: "galerie", titre: "Galerie" });
    return { site: s, reponse: "Une galerie a été ajoutée sous l'en-tête. Glissez vos photos dedans pour remplacer les visuels d'exemple." };
  }
  if (/serif|élégant|elegant|classique/.test(d)) {
    s.police = "serif";
    return { site: s, reponse: "Typographie à empattements appliquée pour un rendu plus élégant." };
  }
  if (/moderne|sans/.test(d)) {
    s.police = "sans";
    return { site: s, reponse: "Typographie moderne sans empattements appliquée." };
  }
  const suppr = d.match(/(?:supprime|retire|enlève|enleve)\s+(?:la\s+)?(?:section\s+)?(\w+)/);
  if (suppr?.[1]) {
    const avant = s.sections.length;
    s.sections = s.sections.filter((x) => !x.titre.toLowerCase().includes(suppr[1]!) && !x.type.includes(suppr[1]!));
    if (s.sections.length < avant) return { site: s, reponse: `Section « ${majuscule(suppr[1])} » retirée.` };
  }
  if (/bouton|cta/.test(d)) {
    const m = demande.match(/[«"“]([^»"”]+)[»"”]/);
    if (m?.[1]) {
      s.hero.cta = m[1];
      return { site: s, reponse: `Le bouton principal affiche maintenant « ${m[1]} ».` };
    }
  }
  return {
    site: s,
    reponse:
      "Je peux changer les couleurs (« passe en bleu »), le thème (« sombre »), le titre (« titre : … »), ajouter une section (tarifs, horaires, galerie), changer la typographie ou retirer une section. Que souhaitez-vous ?",
  };
}

export const exemplesPrompts = [
  "Un site pour mon restaurant « Le Petit Quai » à Bordeaux, ambiance chaleureuse",
  "Un plombier chauffagiste à Toulouse qui veut recevoir des demandes de devis",
  "Une boutique en ligne de bijoux faits main, couleur dorée",
  "Le portfolio d'une photographe de mariage, thème sombre",
];
