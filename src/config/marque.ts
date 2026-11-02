// Tout ce qui définit la marque est ici : changer de nom ou de slogan se fait dans ce fichier.

export const marque = {
  nom: "sebt",
  domaine: "sebt.cloud",
  slogan: "Créez, hébergez, gagnez du temps.",
  accroche:
    "Sites, applications, domaines, emails et serveurs : tout au même endroit, piloté par une IA qui agit avec votre accord.",
  emailSupport: "bonjour@sebt.cloud",
  annee: 2026,
} as const;

export const navigation = [
  { label: "Créateur IA", href: "/#createur" },
  { label: "Hébergement", href: "/#services" },
  { label: "Domaines", href: "/#domaines" },
  { label: "Agent IA", href: "/#agent" },
  { label: "Tarifs", href: "/tarifs" },
] as const;
