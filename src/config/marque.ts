// Tout ce qui définit la marque est ici : changer de nom ou de slogan se fait dans ce fichier.

export const marque = {
  nom: "sebt",
  domaine: "sebt.cloud",
  slogan: "Toute votre entreprise, en moins de temps.",
  accroche:
    "Clients, devis, factures, plannings, stocks et trésorerie dans un seul logiciel, avec un assistant IA qui agit seulement avec votre accord.",
  emailSupport: "bonjour@sebt.cloud",
  emailCommercial: "commercial@sebt.cloud",
  annee: 2026,
  /**
   * Adresse de l'application de gestion (le dépôt Quercy déployé).
   * À remplacer par l'adresse réelle de votre déploiement.
   */
  urlLogiciel: "https://app.sebt.cloud",
} as const;

export const liensLogiciel = {
  essai: `${marque.urlLogiciel}/inscription`,
  connexion: `${marque.urlLogiciel}/connexion`,
  contact: `mailto:${marque.emailCommercial}`,
} as const;

/** Menu du site public (logiciel de gestion). */
export const navigation = [
  { label: "Modules", href: "/#modules" },
  { label: "Assistant IA", href: "/#assistant" },
  { label: "Application terrain", href: "/#terrain" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Sites et applis", href: "/sites" },
] as const;

/** Menu des pages « Sites web » (création et hébergement de sites). */
export const navigationSites = [
  { label: "Créateur IA", href: "/sites#createur" },
  { label: "Hébergement", href: "/sites#services" },
  { label: "Domaines", href: "/sites#domaines" },
  { label: "Applis et logo", href: "/sites#sur-mesure" },
  { label: "Tarifs", href: "/sites/tarifs" },
  { label: "Logiciel de gestion", href: "/" },
] as const;
