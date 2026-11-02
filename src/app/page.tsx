import { Entete } from "@/components/marketing/Entete";
import { Pied } from "@/components/marketing/Pied";
import {
  HeroLogiciel, PromessesLogiciel, Modules, Assistant, Terrain, CorpsDeMetier, Partout, Securite, TarifsLogiciel, SitesWeb, FaqLogiciel, AppelLogiciel,
} from "@/components/marketing/Logiciel";

export default function Accueil() {
  return (
    <div className="min-h-screen bg-nuit text-creme">
      <Entete />
      <main>
        <HeroLogiciel />
        <PromessesLogiciel />
        <Modules />
        <CorpsDeMetier />
        <Assistant />
        <Terrain />
        <Partout />
        <Securite />
        <TarifsLogiciel />
        <SitesWeb />
        <FaqLogiciel />
        <AppelLogiciel />
      </main>
      <Pied />
    </div>
  );
}
