// Le logiciel de gestion sebt (dépôt Quercy) : modules et offres, repris de
// packages/core/src/modules.ts et packages/core/src/billing.ts du dépôt Quercy.
// Gardez ces deux fichiers alignés quand les offres changent.

export type CategorieModule = "relation" | "finance" | "operations" | "personnes" | "plateforme";

export const categories: Record<CategorieModule, string> = {
  relation: "Relation client",
  finance: "Finance",
  operations: "Opérations",
  personnes: "Équipe",
  plateforme: "Plateforme",
};

export interface ModuleLogiciel {
  cle: string;
  nom: string;
  description: string;
  categorie: CategorieModule;
}

export const modules: ModuleLogiciel[] = [
  { cle: "crm", nom: "Contacts & CRM", description: "Entreprises, contacts, prospects et pipeline de ventes.", categorie: "relation" },
  { cle: "sales", nom: "Ventes & facturation", description: "Catalogue, devis, commandes, factures, avoirs et relances.", categorie: "finance" },
  { cle: "purchases", nom: "Achats & dépenses", description: "Fournisseurs, bons de commande, factures fournisseurs et notes de frais.", categorie: "finance" },
  { cle: "inventory", nom: "Stocks & inventaire", description: "Articles, entrepôts, mouvements, alertes et valorisation.", categorie: "operations" },
  { cle: "projects", nom: "Projets & tâches", description: "Projets, tâches, Kanban, Gantt et suivi du temps.", categorie: "operations" },
  { cle: "cleaning", nom: "Nettoyage & interventions", description: "Sites clients, contrats d'entretien, planning des agents, pointage, signatures et contrôles qualité.", categorie: "operations" },
  { cle: "calendar", nom: "Agenda", description: "Calendrier partagé, rendez-vous et rappels.", categorie: "operations" },
  { cle: "support", nom: "Support client", description: "Tickets, priorités, SLA et réponses types.", categorie: "relation" },
  { cle: "hr", nom: "Ressources humaines", description: "Fiches employés, congés, planning et entretiens.", categorie: "personnes" },
  { cle: "treasury", nom: "Trésorerie & comptabilité", description: "Encaissements, rapprochement bancaire, prévisionnel et export FEC.", categorie: "finance" },
  { cle: "documents", nom: "Documents", description: "Dossiers, aperçus, versions et partage par lien.", categorie: "plateforme" },
  { cle: "automations", nom: "Automatisations", description: "Règles « quand… alors… » et journal d'exécution.", categorie: "plateforme" },
  { cle: "integrations", nom: "Intégrations", description: "API publique, webhooks et connecteurs.", categorie: "plateforme" },
];

/** Remise de l'engagement annuel et durée de l'essai Business (sans carte). */
export const remiseAnnuelle = 0.2;
export const joursEssai = 14;

export interface OffreLogiciel {
  cle: "gratuit" | "pro" | "business" | "entreprise";
  nom: string;
  accroche: string;
  /** Prix HT par utilisateur et par mois ; null = sur devis. */
  prixMensuel: number | null;
  points: string[];
  misEnAvant?: boolean;
  bouton: string;
}

export const offresLogiciel: OffreLogiciel[] = [
  {
    cle: "gratuit",
    nom: "Gratuit",
    accroche: "Pour démarrer seul.",
    prixMensuel: 0,
    points: ["1 utilisateur", "2 modules au choix", "1 Go de stockage", "50 crédits IA par mois"],
    bouton: "Commencer gratuitement",
  },
  {
    cle: "pro",
    nom: "Pro",
    accroche: "Pour les petites équipes.",
    prixMensuel: 15,
    points: ["Utilisateurs illimités", "6 modules au choix", "10 Go par utilisateur", "500 crédits IA par utilisateur et par mois"],
    bouton: "Choisir Pro",
  },
  {
    cle: "business",
    nom: "Business",
    accroche: "Tout sebt, sans limite de modules.",
    prixMensuel: 29,
    misEnAvant: true,
    points: ["Tous les modules", "Automatisations", "50 Go par utilisateur", "3 000 crédits IA par utilisateur et par mois"],
    bouton: `Essai gratuit ${joursEssai} jours`,
  },
  {
    cle: "entreprise",
    nom: "Entreprise",
    accroche: "Pour les grandes organisations.",
    prixMensuel: null,
    points: ["Tout Business", "Hébergement dédié possible", "Accompagnement et SLA", "Facturation sur devis"],
    bouton: "Nous contacter",
  },
];

export function prixParMois(o: OffreLogiciel, annuel: boolean) {
  if (o.prixMensuel === null) return null;
  return annuel ? Math.round(o.prixMensuel * (1 - remiseAnnuelle) * 100) / 100 : o.prixMensuel;
}

export const comparatifLogiciel: { label: string; valeurs: [string, string, string, string] }[] = [
  { label: "Utilisateurs", valeurs: ["1", "Illimités", "Illimités", "Illimités"] },
  { label: "Modules", valeurs: ["2 au choix", "6 au choix", "Tous", "Tous"] },
  { label: "Stockage", valeurs: ["1 Go", "10 Go par utilisateur", "50 Go par utilisateur", "200 Go par utilisateur"] },
  { label: "Crédits IA par mois", valeurs: ["50", "500 par utilisateur", "3 000 par utilisateur", "10 000 par utilisateur"] },
  { label: "Automatisations", valeurs: ["—", "—", "Oui", "Oui"] },
  { label: "Hébergement dédié", valeurs: ["—", "—", "—", "Possible"] },
  { label: "Accompagnement et SLA", valeurs: ["—", "—", "—", "Oui"] },
];
