// Contrat entre Claude et le rendu des sites : le schéma JSON imposé à la réponse du modèle,
// et la normalisation qui transforme cette réponse en `SiteGenere` sûr à afficher.

import { genererSite, type SectionSite, type SiteGenere, type TypeSection } from "@/lib/generateur";
import { contraste } from "@/lib/couleurs";

export const TYPES_SECTION: TypeSection[] = ["atouts", "services", "menu", "tarifs", "galerie", "apropos", "chiffres", "etapes", "horaires", "faq", "appel", "contact"];
const TYPOS = ["elegante", "editoriale", "moderne", "chaleureuse"] as const;
const MISES = ["plein", "partage", "editorial"] as const;
const MOTIFS = ["assiette", "pain", "arche", "outil", "elan", "objet", "cadre", "colonne", "vague"] as const;
const ARRONDIS = ["net", "doux", "pilule"] as const;

const texte = (description: string) => ({ type: "string", description });
const hex = (description: string) => ({ type: "string", description: `${description} Format #rrggbb.` });

// Toutes les propriétés sont obligatoires (chaîne vide quand elles ne servent pas) : c'est
// plus robuste et cela reste sous les limites de complexité des sorties structurées.
export const schemaSite = {
  type: "object",
  additionalProperties: false,
  required: ["nom", "secteur", "ville", "palette", "typo", "mise", "motif", "arrondi", "hero", "infos", "sections"],
  properties: {
    nom: texte("Nom de l'entreprise, repris de la description ou inventé s'il n'est pas donné."),
    secteur: texte("Secteur d'activité en 1 à 3 mots, ex. « Restauration »."),
    ville: texte("Ville citée dans la description, sinon chaîne vide."),
    palette: {
      type: "object",
      additionalProperties: false,
      required: ["fond", "texte", "accent", "doux"],
      properties: {
        fond: hex("Couleur de fond principale."),
        texte: hex("Couleur du texte, très contrastée avec le fond."),
        accent: hex("Couleur de marque pour les boutons et les détails."),
        doux: hex("Variante du fond pour alterner les sections, proche du fond."),
      },
    },
    typo: { type: "string", enum: [...TYPOS], description: "elegante = serif doux (Fraunces) ; editoriale = serif magazine (Playfair) ; moderne = sans-serif précise (Geist) ; chaleureuse = grotesque expressive (Bricolage)." },
    mise: { type: "string", enum: [...MISES], description: "plein = titre sur grande image ; partage = texte et image côte à côte ; editorial = grand titre centré puis image large." },
    motif: { type: "string", enum: [...MOTIFS], description: "Dessin au trait des visuels générés, choisi pour évoquer le métier." },
    arrondi: { type: "string", enum: [...ARRONDIS], description: "Forme des boutons et cartes." },
    hero: {
      type: "object",
      additionalProperties: false,
      required: ["surtitre", "titre", "sousTitre", "cta", "ctaSecondaire"],
      properties: {
        surtitre: texte("2 à 6 mots au-dessus du titre."),
        titre: texte("Titre principal, 3 à 10 mots, spécifique à cette entreprise."),
        sousTitre: texte("Une ou deux phrases concrètes, 30 mots au plus."),
        cta: texte("Action principale, 2 à 4 mots."),
        ctaSecondaire: texte("Action secondaire, 2 à 4 mots."),
      },
    },
    infos: {
      type: "object",
      additionalProperties: false,
      required: ["bandeau"],
      properties: { bandeau: texte("Information pratique très courte en haut de page (horaires, livraison, urgence), ou chaîne vide.") },
    },
    sections: {
      type: "array",
      description: "5 à 8 sections dans l'ordre d'affichage. La dernière est « contact ».",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["type", "surtitre", "titre", "texte", "cta", "items"],
        properties: {
          type: { type: "string", enum: TYPES_SECTION },
          surtitre: texte("Petit libellé au-dessus du titre (1 à 3 mots), ou chaîne vide."),
          titre: texte("Titre de la section."),
          texte: texte("Paragraphe d'introduction, ou chaîne vide."),
          cta: texte("Texte du bouton (sections « appel » uniquement), sinon chaîne vide."),
          items: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["titre", "texte", "prix", "tag"],
              properties: {
                titre: texte("Nom de l'élément."),
                texte: texte("Description courte, ou chaîne vide."),
                prix: texte("Prix indicatif avec unité (ex. « 12 € »), ou chaîne vide."),
                tag: texte("Étiquette courte (ex. « Le plus choisi »), ou chaîne vide."),
              },
            },
          },
        },
      },
    },
  },
} as const;

export const schemaModification = {
  type: "object",
  additionalProperties: false,
  required: ["reponse", "site"],
  properties: {
    reponse: texte("Une ou deux phrases à l'utilisateur : ce qui a été modifié."),
    site: schemaSite,
  },
} as const;

/* ---------- Normalisation ---------- */

const HEX = /^#[0-9a-f]{6}$/i;
const choix = <T extends string>(v: unknown, liste: readonly T[], defaut: T): T => {
  const s = typeof v === "string" ? v.toLowerCase() : "";
  return (liste as readonly string[]).includes(s) ? (s as T) : defaut;
};
const chaine = (v: unknown, max = 400) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const option = (v: unknown, max = 400) => chaine(v, max) || undefined;
const slug = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "").slice(0, 24) || "contact";

/** Transforme la réponse du modèle en site affichable, en complétant ce qui manque. */
export function normaliserSite(brut: unknown, description: string, base?: SiteGenere): SiteGenere {
  const secours = base ?? genererSite(description);
  const b = (brut ?? {}) as Record<string, any>;
  const p = (b.palette ?? {}) as Record<string, unknown>;
  const couleur = (v: unknown, defaut: string) => (typeof v === "string" && HEX.test(v) ? v.toLowerCase() : defaut);

  const palette = {
    fond: couleur(p.fond, secours.palette.fond),
    texte: couleur(p.texte, secours.palette.texte),
    accent: couleur(p.accent, secours.palette.accent),
    doux: couleur(p.doux, secours.palette.doux),
  };
  // Lisibilité garantie, quoi que propose le modèle
  if (contraste(palette.texte, palette.fond) < 7) {
    palette.texte = contraste("#141414", palette.fond) >= contraste("#f5f5f2", palette.fond) ? "#141414" : "#f5f5f2";
  }

  const h = (b.hero ?? {}) as Record<string, unknown>;
  const sections: SectionSite[] = (Array.isArray(b.sections) ? b.sections : [])
    .filter((s: any) => s && TYPES_SECTION.includes(s.type) && chaine(s.titre))
    .slice(0, 10)
    .map((s: any) => ({
      type: s.type as TypeSection,
      surtitre: option(s.surtitre, 60),
      titre: chaine(s.titre, 120),
      texte: option(s.texte, 600),
      cta: option(s.cta, 40),
      items: (Array.isArray(s.items) ? s.items : [])
        .filter((it: any) => it && typeof it === "object")
        .slice(0, 12)
        .map((it: any) => ({ titre: chaine(it.titre, 120), texte: option(it.texte, 300), prix: option(it.prix, 30), tag: option(it.tag, 30) })),
    }));
  if (!sections.some((s) => s.type === "contact")) sections.push({ type: "contact", surtitre: "Contact", titre: "Nous écrire", items: [] });

  const typo = choix(b.typo, TYPOS, secours.typo ?? "moderne");
  const nom = chaine(b.nom, 60) || secours.nom;
  const ville = option(b.ville, 60);

  return {
    nom,
    secteur: chaine(b.secteur, 40) || secours.secteur,
    ville,
    palette,
    police: typo === "elegante" || typo === "editoriale" ? "serif" : "sans",
    typo,
    mise: choix(b.mise, MISES, secours.mise ?? "partage"),
    motif: choix(b.motif, MOTIFS, secours.motif ?? "vague"),
    arrondi: choix(b.arrondi, ARRONDIS, secours.arrondi ?? "doux"),
    hero: {
      surtitre: chaine(h.surtitre, 80) || secours.hero.surtitre,
      titre: chaine(h.titre, 140) || secours.hero.titre,
      sousTitre: chaine(h.sousTitre, 300) || secours.hero.sousTitre,
      cta: chaine(h.cta, 40) || secours.hero.cta,
      ctaSecondaire: option(h.ctaSecondaire, 40),
    },
    infos: {
      bandeau: option((b.infos as any)?.bandeau, 140),
      // Coordonnées : jamais inventées par le modèle, toujours des champs à remplir
      telephone: secours.infos?.telephone ?? "05 00 00 00 00",
      email: `contact@${slug(nom)}.fr`,
      adresse: ville ? `[Adresse], ${ville}` : (secours.infos?.adresse ?? "[Votre adresse]"),
    },
    sections: sections.length >= 2 ? sections : secours.sections,
  };
}
