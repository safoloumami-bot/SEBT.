import type { ReactNode } from "react";
import Link from "next/link";
import { Entete } from "@/components/marketing/Entete";
import { Pied } from "@/components/marketing/Pied";
import { miseAJourLegale } from "@/config/legal";

export const pagesLegales = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/cgu", label: "CGU" },
  { href: "/cgv", label: "CGV" },
] as const;

/** Mise en page commune des pages légales : titre, sommaire des autres pages, texte lisible. */
export function PageLegale({ titre, intro, children }: { titre: string; intro?: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-nuit text-creme">
      <Entete />
      <main className="mx-auto max-w-3xl px-6 pt-20 pb-24 md:pt-28">
        <p className="font-mono text-[12.5px] tracking-wide text-or uppercase">Informations légales</p>
        <h1 className="titre-pub mt-3 text-[2.4rem] leading-[1.05] md:text-[3.4rem]">{titre}</h1>
        <p className="mt-4 text-sm text-taupe">Dernière mise à jour : {miseAJourLegale}</p>
        {intro && <p className="mt-6 text-lg text-taupe">{intro}</p>}
        <nav aria-label="Autres pages légales" className="mt-8 flex flex-wrap gap-2">
          {pagesLegales.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="rounded-full border border-creme/[0.1] px-3.5 py-1.5 text-[13px] text-taupe transition hover:border-creme/30 hover:text-creme"
            >
              {p.label}
            </Link>
          ))}
        </nav>
        <div className="texte-legal mt-12 space-y-10">{children}</div>
      </main>
      <Pied />
    </div>
  );
}

export function Section({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-medium text-creme">{titre}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-taupe [&_a]:text-creme [&_a]:underline [&_a]:decoration-creme/30 [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-creme">
        {children}
      </div>
    </section>
  );
}

/** Valeur de l'éditeur ; « à compléter » bien visible tant qu'elle manque. */
export function Info({ valeur }: { valeur: string | null }) {
  if (valeur) return <>{valeur}</>;
  return <mark className="rounded bg-ambre/20 px-1.5 py-0.5 text-ambre">à compléter</mark>;
}
