import type { Metadata } from "next";
import { marque } from "@/config/marque";
import { PageLegale } from "@/components/legal/PageLegale";
import { TexteMentions } from "@/components/legal/textes/TexteMentions";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Éditeur, hébergeur et propriété intellectuelle du site et du logiciel ${marque.nom}.`,
};

export default function MentionsLegales() {
  return (
    <PageLegale titre="Mentions légales">
      <TexteMentions />
    </PageLegale>
  );
}
