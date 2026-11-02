import type { Metadata } from "next";
import { Fragment } from "react";
import { Check, Minus } from "lucide-react";
import { Entete } from "@/components/marketing/Entete";
import { Pied } from "@/components/marketing/Pied";
import { Tarifs, Faq, AppelFinal } from "@/components/marketing/Sections";
import { comparatif, offresWeb } from "@/config/offres";
import { Apparition } from "@/components/marketing/Apparition";

export const metadata: Metadata = { title: "Tarifs des sites web" };

function Valeur({ v }: { v: string }) {
  if (v === "Oui") return <Check className="mx-auto size-4 text-lagon" aria-label="Oui" />;
  if (v === "—") return <Minus className="mx-auto size-4 text-creme/25" aria-label="Non" />;
  return <span>{v}</span>;
}

export default function PageTarifs() {
  return (
    <div className="min-h-screen bg-nuit text-creme">
      <Entete espace="sites" />
      <main>
        <Apparition className="mx-auto max-w-3xl px-6 pt-20 text-center md:pt-28">
          <p className="font-mono text-[12.5px] tracking-wide text-or uppercase">Sites web · Tarifs</p>
          <h1 className="titre-pub mt-3 text-[2.6rem] leading-[1.04] md:text-[4.25rem]">Un prix. <span className="text-taupe">Le même, longtemps.</span></h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-taupe">
            Pas d&apos;engagement de 48 mois, pas de prix barré qui quadruple au renouvellement. Changez d&apos;offre ou partez quand vous voulez.
          </p>
        </Apparition>
        <Tarifs titre={false} />

        <section className="mx-auto max-w-6xl px-6 pb-24">
          <h2 className="titre-pub text-3xl md:text-4xl">Comparatif détaillé</h2>
          <div className="defile-sombre mt-8 overflow-x-auto rounded-2xl border border-creme/[0.08] bg-nuit-2/60">
            <table className="w-full min-w-[680px] text-sm">
              <thead className="bg-nuit-2">
                <tr className="border-b border-creme/[0.08]">
                  <th className="w-[40%] px-5 py-4 text-left font-medium text-taupe">Fonctionnalité</th>
                  {offresWeb.map((o) => (
                    <th key={o.id} className="px-5 py-4 text-center">
                      <span className="text-lg font-medium text-creme">{o.nom}</span>
                      <span className="block font-mono text-xs font-normal text-taupe-2">dès {o.prixAnnuel.toFixed(2).replace(".", ",")} €/mois</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparatif.map((c) => (
                  <Fragment key={c.categorie}>
                    <tr className="bg-creme/[0.03]">
                      <td colSpan={4} className="px-5 py-2.5 font-mono text-xs tracking-wide text-or uppercase">{c.categorie}</td>
                    </tr>
                    {c.lignes.map((l) => (
                      <tr key={c.categorie + l.label} className="border-t border-creme/[0.06]">
                        <td className="px-5 py-3 text-taupe">{l.label}</td>
                        {l.valeurs.map((v, i) => (
                          <td key={i} className="px-5 py-3 text-center text-creme"><Valeur v={v} /></td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-taupe-2">Prix hors taxes. « Illimité » : usage raisonnable d&apos;un site professionnel, détaillé dans les conditions d&apos;utilisation.</p>
        </section>
        <Faq />
        <AppelFinal />
      </main>
      <Pied />
    </div>
  );
}
