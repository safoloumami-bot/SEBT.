import { NextResponse } from "next/server";
import { modifierSite, type SiteGenere } from "@/lib/generateur";
import { autorise, iaDisponible, modifierAvecClaude } from "@/lib/ia/claude";

// Modifie un site existant à partir d'une demande en langage naturel.
export const maxDuration = 60;

const ip = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

export async function POST(req: Request) {
  const corps = (await req.json().catch(() => ({}))) as { site?: SiteGenere; demande?: unknown };
  const demande = typeof corps.demande === "string" ? corps.demande.trim().slice(0, 600) : "";
  const site = corps.site;
  if (!site || typeof site !== "object" || !Array.isArray(site.sections) || !demande) {
    return NextResponse.json({ erreur: "Requête incomplète." }, { status: 400 });
  }

  if (!iaDisponible()) return NextResponse.json({ ...modifierSite(site, demande), source: "modele" });
  if (!autorise(ip(req), "modifier", 40, 10 * 60_000)) {
    return NextResponse.json({ erreur: "Trop de modifications d'affilée. Réessayez dans quelques minutes." }, { status: 429 });
  }

  try {
    return NextResponse.json({ ...(await modifierAvecClaude(site, demande)), source: "claude" });
  } catch (e) {
    console.error("[modifier]", e);
    return NextResponse.json({ ...modifierSite(site, demande), source: "modele" });
  }
}
