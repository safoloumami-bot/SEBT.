// Informations légales de l'éditeur, reprises par toutes les pages légales.
// Un champ à `null` s'affiche « à compléter » en surbrillance : rien ne doit rester à null
// au moment de la mise en ligne.

export const editeur = {
  /** Raison sociale (société) ou nom et prénom (entrepreneur individuel). */
  raisonSociale: null as string | null,
  /** Forme juridique : SAS, SASU, SARL, EI, micro-entreprise… */
  forme: null as string | null,
  /** Capital social, ex. « 1 000 € » (laisser null pour une entreprise individuelle). */
  capital: null as string | null,
  siren: null as string | null,
  /** Ville du RCS, ex. « RCS Cahors » (sociétés) ; null pour une micro-entreprise non inscrite. */
  rcs: null as string | null,
  /** Numéro de TVA intracommunautaire, ou « Non applicable (franchise en base de TVA) ». */
  tva: null as string | null,
  adresse: null as string | null,
  /** Directeur ou directrice de la publication. */
  directeurPublication: null as string | null,
  /** Adresse e-mail de contact qui fonctionne (obligatoire). */
  email: null as string | null,
  telephone: null as string | null,
  /** Ville du tribunal compétent pour les litiges entre professionnels. */
  tribunal: null as string | null,
};

/** Date de dernière mise à jour affichée en tête des pages. */
export const miseAJourLegale = "9 novembre 2026";

/** Hébergeurs et sous-traitants réellement utilisés. Tenir cette liste à jour. */
export const hebergeur = {
  nom: "Netlify, Inc.",
  adresse: "512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis",
  site: "https://www.netlify.com",
};

export const sousTraitants: { nom: string; role: string; lieu: string }[] = [
  { nom: "Netlify, Inc.", role: "Hébergement du site et du logiciel", lieu: "États-Unis (clauses contractuelles types)" },
  { nom: "Fournisseur de la base de données", role: "Stockage des données du logiciel", lieu: "à compléter" },
  { nom: "Stripe Payments Europe, Ltd.", role: "Paiement des abonnements et des factures en ligne", lieu: "Irlande / États-Unis" },
  { nom: "Resend, Inc.", role: "Envoi des e-mails (connexion, factures, relances, alertes)", lieu: "États-Unis (clauses contractuelles types)" },
  { nom: "Anthropic, PBC", role: "Assistant IA (questions, rédaction, lecture de documents)", lieu: "États-Unis (clauses contractuelles types)" },
  { nom: "Functional Software, Inc. (Sentry)", role: "Suivi des erreurs techniques, si activé", lieu: "Union européenne" },
  { nom: "Google et Microsoft", role: "Connexion avec un compte Google ou Microsoft, au choix de l'utilisateur", lieu: "États-Unis" },
];
