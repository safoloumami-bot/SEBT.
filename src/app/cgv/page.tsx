import type { Metadata } from "next";
import { marque } from "@/config/marque";
import { PageLegale } from "@/components/legal/PageLegale";
import { TexteCgv } from "@/components/legal/textes/TexteCgv";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: `Prix, essai, paiement, résiliation et remboursement des abonnements ${marque.nom}.`,
};

export default function Cgv() {
  return (
    <PageLegale
      titre="Conditions générales de vente"
      intro={`Comment s'achète un abonnement ${marque.nom} : prix, essai, paiement, résiliation. Elles complètent les CGU.`}
    >
      <TexteCgv />
    </PageLegale>
  );
}
