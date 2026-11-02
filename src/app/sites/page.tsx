import type { Metadata } from "next";
import { Entete } from "@/components/marketing/Entete";
import { Pied } from "@/components/marketing/Pied";
import { Hero } from "@/components/marketing/Hero";
import { PromessesSites, Services, Domaines, Agent, Pourquoi, Tarifs, Faq, AppelFinal } from "@/components/marketing/Sections";

export const metadata: Metadata = {
  title: "Sites web : création et hébergement",
  description: "Créez votre site en une minute avec l'IA, et hébergez-le avec domaine, emails et sauvegardes.",
};

export default function PageSites() {
  return (
    <div className="min-h-screen bg-nuit text-creme">
      <Entete espace="sites" />
      <main>
        <div id="createur" className="scroll-mt-16">
          <Hero />
        </div>
        <PromessesSites />
        <Services />
        <Agent />
        <Domaines />
        <Pourquoi />
        <Tarifs />
        <Faq />
        <AppelFinal />
      </main>
      <Pied />
    </div>
  );
}
