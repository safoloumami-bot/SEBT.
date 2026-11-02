import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import type { SiteGenere } from "@/lib/generateur";
import { schemaModification, schemaSite, normaliserSite } from "./schema";

// Appels à l'API Claude pour le créateur de sites. Côté serveur uniquement : la clé
// ANTHROPIC_API_KEY ne doit jamais être exposée au navigateur.

export const iaDisponible = () => Boolean(process.env.ANTHROPIC_API_KEY);
const modele = () => process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";

let client: Anthropic | null = null;
const api = () => (client ??= new Anthropic());

const CONSIGNES = `Tu es directeur artistique et rédacteur web. Tu conçois la page d'accueil d'une petite entreprise française à partir de la description de son gérant. Le rendu visuel est assuré par un moteur existant : tu choisis le contenu et la direction artistique en remplissant la structure demandée.

OBJECTIF : un site qui ne pourrait appartenir qu'à cette entreprise. Le gérant doit s'y reconnaître immédiatement.

RÉDACTION
- Français naturel, précis, chaleureux sans être niais. Phrases courtes. Pas de superlatifs creux (« exceptionnel », « unique », « passionné », « de qualité »), pas de points d'exclamation, pas de clichés (« bienvenue sur notre site », « n'hésitez pas »).
- Exploite chaque détail de la description : produits, spécialités, ville, quartier, clientèle, ambiance, valeurs. Ce que la description ne dit pas, déduis-le de façon plausible et concrète pour ce métier précis (une crêperie bretonne n'a pas la carte d'un bistrot lyonnais).
- Le titre principal dit ce qui rend cette entreprise différente, pas seulement son métier. Évite le schéma « [Nom], le goût du vrai ».
- Noms de plats, de produits ou de prestations : précis et évocateurs, avec des prix indicatifs réalistes pour la France en 2026.
- INTERDIT d'inventer : avis ou témoignages de clients, notes, récompenses, labels, nombre de clients, années d'expérience, chiffres d'activité, adresse, téléphone, noms de personnes. Si une information de ce type serait utile, écris un champ à compléter entre crochets, par exemple « [Votre prénom] ».

DIRECTION ARTISTIQUE
- Palette : choisis-la pour cette entreprise précise (matières, lieu, ambiance, clientèle), pas une palette générique de son secteur. Évite les accents vus partout (violet SaaS, bleu #3b82f6, vert menthe). Le texte doit être très contrasté avec le fond. « doux » est une variante proche du fond. Thème sombre seulement si l'ambiance ou la demande s'y prête.
- typo, mise, motif et arrondi : combine-les selon la personnalité de l'entreprise. Varie : un même métier peut être raffiné, brut, joyeux ou minimal selon la description.

STRUCTURE (5 à 8 sections, la dernière est « contact »)
- Choisis et ordonne les sections selon ce qui compte pour CE client : un restaurant met la carte en avant, un artisan rassure (engagements, étapes), un portfolio montre d'abord les travaux, une boutique les produits.
- Types : atouts (3 points forts courts, souvent juste après l'en-tête) ; menu (liste avec prix, idéale pour une carte ou un comptoir) ; services (3 à 6 cartes descriptives) ; tarifs (2 à 6 formules avec prix, « tag » sur celle à mettre en avant) ; galerie (4 ou 6 visuels légendés, avec « prix » pour des produits) ; apropos (histoire, démarche) ; etapes (3 ou 4 étapes d'un parcours client) ; horaires (si l'entreprise reçoit du public) ; faq (3 questions que les clients se posent vraiment) ; appel (bandeau d'action avec « cta ») ; contact (formulaire et coordonnées, toujours en dernier) ; chiffres (à éviter : seulement pour des engagements, jamais des statistiques inventées).
- Champs vides : utilise une chaîne vide quand un champ ne sert pas.`;

function texteReponse(r: Anthropic.Messages.Message) {
  if (r.stop_reason === "refusal") throw new Error("Demande refusée par le modèle.");
  if (r.stop_reason === "max_tokens") throw new Error("Réponse incomplète (limite de longueur atteinte).");
  const bloc = r.content.find((b) => b.type === "text");
  if (!bloc || bloc.type !== "text") throw new Error("Réponse vide.");
  return JSON.parse(bloc.text) as unknown;
}

export async function genererAvecClaude(description: string): Promise<SiteGenere> {
  const r = await api().messages.create({
    model: modele(),
    max_tokens: 6000,
    system: CONSIGNES,
    messages: [{ role: "user", content: `Description du client :\n"""\n${description}\n"""` }],
    output_config: { format: { type: "json_schema", schema: schemaSite as unknown as Record<string, unknown> } },
  });
  return normaliserSite(texteReponse(r), description);
}

export async function modifierAvecClaude(site: SiteGenere, demande: string): Promise<{ site: SiteGenere; reponse: string }> {
  const { infos, police, ...modifiable } = site;
  const r = await api().messages.create({
    model: modele(),
    max_tokens: 7000,
    system: `${CONSIGNES}

MODIFICATION : tu reçois un site existant et une demande du client. Applique la demande, et seulement elle : tout le reste est recopié à l'identique. Si la demande est impossible ou floue, ne change rien et explique-le dans « reponse ».`,
    messages: [
      {
        role: "user",
        content: `Site actuel :\n${JSON.stringify({ ...modifiable, infos: { bandeau: infos?.bandeau ?? "" } })}\n\nDemande du client :\n"""\n${demande}\n"""`,
      },
    ],
    output_config: { format: { type: "json_schema", schema: schemaModification as unknown as Record<string, unknown> } },
  });
  const brut = texteReponse(r) as { reponse?: unknown; site?: unknown };
  const nouveau = normaliserSite(brut.site, site.nom, site);
  return { site: nouveau, reponse: typeof brut.reponse === "string" && brut.reponse ? brut.reponse.slice(0, 400) : "C'est fait." };
}

/* ---------- Garde-fou contre les abus (le créateur de la landing est public) ---------- */

const appels = new Map<string, number[]>();

/** Limite simple par adresse IP, en mémoire : suffisant pour une démo, à remplacer par Redis en production. */
export function autorise(ip: string, cle: string, max: number, fenetreMs: number) {
  const k = `${cle}:${ip}`;
  const maintenant = Date.now();
  const recents = (appels.get(k) ?? []).filter((t) => maintenant - t < fenetreMs);
  if (recents.length >= max) return false;
  recents.push(maintenant);
  appels.set(k, recents);
  return true;
}
