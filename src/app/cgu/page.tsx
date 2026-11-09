import type { Metadata } from "next";
import { marque } from "@/config/marque";
import { PageLegale } from "@/components/legal/PageLegale";
import { TexteCgu } from "@/components/legal/textes/TexteCgu";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation",
  description: `Règles d'utilisation du logiciel ${marque.nom} : compte, usage, données, assistant IA, responsabilités.`,
};

export default function Cgu() {
  return (
    <PageLegale
      titre="Conditions générales d'utilisation"
      intro={`Les règles d'utilisation du logiciel ${marque.nom}. En créant un compte, vous les acceptez. Les conditions de paiement sont dans les CGV.`}
    >
      <TexteCgu />
    </PageLegale>
  );
}
