"use client";

import { X } from "lucide-react";
import { useRef, useState } from "react";
import { cx } from "@/components/ui";
import { TexteCgu } from "./textes/TexteCgu";
import { TexteCgv } from "./textes/TexteCgv";
import { TexteConfidentialite } from "./textes/TexteConfidentialite";
import { TexteMentions } from "./textes/TexteMentions";

const onglets = [
  { cle: "mentions", label: "Mentions légales", Texte: TexteMentions },
  { cle: "confidentialite", label: "Confidentialité", Texte: TexteConfidentialite },
  { cle: "cgu", label: "CGU", Texte: TexteCgu },
  { cle: "cgv", label: "CGV", Texte: TexteCgv },
] as const;

/**
 * Un seul petit lien en bas de page : il ouvre une fenêtre avec les quatre textes légaux en
 * onglets, pour ne pas charger le pied de page. Les pages /mentions-legales, /confidentialite,
 * /cgu et /cgv restent accessibles par leur adresse (liens de l'inscription).
 */
export function InfosLegales() {
  const fenetre = useRef<HTMLDialogElement>(null);
  const [actif, setActif] = useState<(typeof onglets)[number]["cle"]>("mentions");
  const Texte = onglets.find((o) => o.cle === actif)!.Texte;

  return (
    <>
      <button
        type="button"
        onClick={() => fenetre.current?.showModal()}
        className="cursor-pointer underline-offset-4 hover:text-creme hover:underline"
      >
        Informations légales
      </button>
      <dialog
        ref={fenetre}
        aria-label="Informations légales"
        onClick={(e) => e.target === fenetre.current && fenetre.current.close()}
        className="m-auto max-h-[85vh] w-[min(46rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-creme/[0.08] bg-nuit-2 p-0 text-creme backdrop:bg-black/70"
      >
        <div className="flex items-center justify-between gap-4 border-b border-creme/[0.06] px-5 py-3">
          <div role="tablist" className="flex flex-wrap gap-1.5">
            {onglets.map((o) => (
              <button
                key={o.cle}
                role="tab"
                aria-selected={actif === o.cle}
                onClick={() => setActif(o.cle)}
                className={cx(
                  "cursor-pointer rounded-full px-3 py-1 text-[13px] transition",
                  actif === o.cle ? "bg-creme text-nuit" : "text-taupe hover:text-creme",
                )}
              >
                {o.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => fenetre.current?.close()}
            aria-label="Fermer"
            className="cursor-pointer rounded-full p-1.5 text-taupe hover:bg-creme/[0.06] hover:text-creme"
          >
            <X className="size-4" />
          </button>
        </div>
        <div role="tabpanel" className="max-h-[calc(85vh-3.5rem)] space-y-8 overflow-y-auto px-6 py-6 text-[14.5px]">
          <Texte />
        </div>
      </dialog>
    </>
  );
}
