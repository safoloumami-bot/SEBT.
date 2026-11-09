import type { Metadata } from "next";
import { marque } from "@/config/marque";
import { PageLegale } from "@/components/legal/PageLegale";
import { TexteConfidentialite } from "@/components/legal/textes/TexteConfidentialite";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: `Données collectées par ${marque.nom}, finalités, durées de conservation, sous-traitants et vos droits (RGPD).`,
};

export default function Confidentialite() {
  return (
    <PageLegale
      titre="Politique de confidentialité"
      intro={`Ce que ${marque.nom} fait de vos données, en clair. Nous ne vendons aucune donnée et n'affichons aucune publicité.`}
    >
      <TexteConfidentialite />
    </PageLegale>
  );
}
