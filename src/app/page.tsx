import { Entete } from "@/components/marketing/Entete";
import { Pied } from "@/components/marketing/Pied";
import { Hero } from "@/components/marketing/Hero";
import { Promesses, Services, Domaines, Agent, Pourquoi, Tarifs, Faq, AppelFinal } from "@/components/marketing/Sections";

export default function Accueil() {
  return (
    <div className="min-h-screen bg-nuit text-creme">
      <Entete />
      <main>
        <div id="createur" className="scroll-mt-16">
          <Hero />
        </div>
        <Promesses />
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
