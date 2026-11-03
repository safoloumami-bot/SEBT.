import type { Metadata } from "next";
import { Entete } from "@/components/marketing/Entete";
import { Pied } from "@/components/marketing/Pied";
import { Hero } from "@/components/marketing/Hero";
import { SurMesure } from "@/components/marketing/SurMesure";
import { PromessesSites, Services, Domaines, Agent, Pourquoi, Tarifs, Faq, AppelFinal } from "@/components/marketing/Sections";

export const metadata: Metadata = {
  title: "Sites web : création et hébergement",
  description: "Créez votre site en une minute avec l'IA, hébergez-le avec domaine et emails, et faites réaliser vos applis et votre logo sur demande.",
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
        <SurMesure />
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
