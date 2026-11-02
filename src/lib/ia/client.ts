// Côté navigateur : appelle l'API du créateur, avec repli sur le générateur intégré si le
// serveur est injoignable (démo statique, hors ligne…).

import { genererSite, modifierSite, type SiteGenere } from "@/lib/generateur";

export type Source = "claude" | "modele";

export async function genererSiteIA(description: string): Promise<{ site: SiteGenere; source: Source; erreur?: string }> {
  try {
    const r = await fetch("/api/generer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ description }) });
    const d = await r.json();
    if (r.ok && d.site) return { site: d.site, source: d.source };
    return { site: genererSite(description), source: "modele", erreur: d.erreur };
  } catch {
    return { site: genererSite(description), source: "modele" };
  }
}

export async function modifierSiteIA(site: SiteGenere, demande: string): Promise<{ site: SiteGenere; reponse: string; source: Source }> {
  try {
    const r = await fetch("/api/modifier", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ site, demande }) });
    const d = await r.json();
    if (r.ok && d.site) return { site: d.site, reponse: d.reponse, source: d.source };
    if (d.erreur) return { site, reponse: d.erreur, source: "modele" };
  } catch {
    /* repli ci-dessous */
  }
  return { ...modifierSite(site, demande), source: "modele" };
}

/** Le site généré sur la landing est conservé pour l'inscription, sans le régénérer. */
const CLE = "sebt-site-genere";
export function memoriserSite(projet: string, site: SiteGenere) {
  try { sessionStorage.setItem(CLE, JSON.stringify({ projet, site })); } catch { /* navigation privée */ }
}
export function siteMemorise(projet: string): SiteGenere | null {
  try {
    const d = JSON.parse(sessionStorage.getItem(CLE) ?? "null");
    return d?.projet === projet ? (d.site as SiteGenere) : null;
  } catch {
    return null;
  }
}
