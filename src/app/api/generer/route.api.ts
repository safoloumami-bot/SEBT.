import { NextResponse } from "next/server";
import { genererSite } from "@/lib/generateur";
import { autorise, genererAvecClaude, iaDisponible } from "@/lib/ia/claude";

// Génère un site à partir d'une description. Sans clé API, renvoie le modèle intégré.
export const maxDuration = 60;

const ip = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

export async function POST(req: Request) {
  const corps = (await req.json().catch(() => ({}))) as { description?: unknown };
  const description = typeof corps.description === "string" ? corps.description.trim().slice(0, 800) : "";
  if (description.length < 3) return NextResponse.json({ erreur: "Décrivez votre projet en quelques mots." }, { status: 400 });

  if (!iaDisponible()) return NextResponse.json({ site: genererSite(description), source: "modele" });
  if (!autorise(ip(req), "generer", 8, 10 * 60_000)) {
    return NextResponse.json({ erreur: "Trop de générations d'affilée. Réessayez dans quelques minutes." }, { status: 429 });
  }

  try {
    const site = await genererAvecClaude(description);
    return NextResponse.json({ site, source: "claude" });
  } catch (e) {
    console.error("[generer]", e);
    return NextResponse.json({ site: genererSite(description), source: "modele" });
  }
}
