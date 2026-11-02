import Link from "next/link";
import { Logo } from "@/components/ui";
import { marque } from "@/config/marque";

const colonnes = [
  {
    titre: "Créer",
    liens: [
      ["Créateur de site IA", "/#createur"],
      ["Modèles", "/#createur"],
      ["Boutique en ligne", "/#services"],
      ["Générateur de logo", "/#createur"],
    ],
  },
  {
    titre: "Héberger",
    liens: [
      ["Hébergement web", "/tarifs"],
      ["WordPress", "/#services"],
      ["Applications Node, Python, Docker", "/#services"],
      ["Serveurs VPS", "/tarifs#vps"],
    ],
  },
  {
    titre: "Domaines & emails",
    liens: [
      ["Rechercher un domaine", "/#domaines"],
      ["Transférer un domaine", "/#domaines"],
      ["Emails professionnels", "/#services"],
    ],
  },
  {
    titre: "sebt",
    liens: [
      ["Tarifs", "/tarifs"],
      ["Agent IA", "/#agent"],
      ["Statut des services", "/#"],
      ["Contact", `mailto:${marque.emailSupport}`],
    ],
  },
];

export function Pied() {
  return (
    <footer className="border-t border-creme/[0.06] bg-nuit text-creme">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="col-span-2 md:col-span-1">
            <Logo clair className="h-6" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-taupe">{marque.slogan} Hébergement européen, support humain en français.</p>
          </div>
          {colonnes.map((c) => (
            <nav key={c.titre} aria-label={c.titre}>
              <p className="text-[13px] font-medium text-creme">{c.titre}</p>
              <ul className="mt-4 space-y-2.5">
                {c.liens.map(([l, h]) => (
                  <li key={l}>
                    <Link href={h!} className="text-[13.5px] text-taupe transition hover:text-creme">{l}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-creme/[0.06] pt-6 text-[13px] text-taupe-2 md:flex-row">
          <p>© {marque.annee} {marque.nom}. Prix affichés hors taxes.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/#" className="hover:text-creme">Mentions légales</Link>
            <Link href="/#" className="hover:text-creme">Confidentialité</Link>
            <Link href="/#" className="hover:text-creme">CGV</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
