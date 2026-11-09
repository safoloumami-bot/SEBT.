import type { Metadata } from "next";
import Link from "next/link";
import { Info, PageLegale, Section } from "@/components/legal/PageLegale";
import { editeur } from "@/config/legal";
import { marque } from "@/config/marque";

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
      <Section titre="1. Le service">
        <p>
          {marque.nom} est un logiciel de gestion en ligne pour les professionnels, édité par <Info valeur={editeur.raisonSociale} /> (voir
          les <Link href="/mentions-legales">mentions légales</Link>). Il s&apos;utilise dans le navigateur, en application de bureau et
          sur téléphone. Les modules disponibles dépendent de l&apos;offre choisie, décrite sur la page <Link href="/tarifs">Tarifs</Link>.
        </p>
      </Section>

      <Section titre="2. Votre compte">
        <ul>
          <li>Vous devez être majeur et agir pour une activité professionnelle (entreprise, indépendant, association).</li>
          <li>Les informations du compte doivent être exactes. Vous gardez votre mot de passe secret ; activez la double authentification si possible.</li>
          <li>Un « espace » correspond à une entreprise. Son propriétaire invite les membres et choisit leurs rôles ; il est responsable des accès qu&apos;il donne.</li>
          <li>Prévenez-nous sans attendre si vous pensez que votre compte a été utilisé par quelqu&apos;un d&apos;autre.</li>
        </ul>
      </Section>

      <Section titre="3. Ce qui est interdit">
        <ul>
          <li>Utiliser {marque.nom} pour une activité illégale, envoyer du spam ou des contenus illicites.</li>
          <li>Tenter d&apos;accéder aux données d&apos;un autre espace, contourner les limites des offres ou les mesures de sécurité.</li>
          <li>Surcharger volontairement le service, ou l&apos;utiliser de manière automatisée hors de l&apos;API publique et de ses limites.</li>
          <li>Revendre ou mettre le logiciel à disposition de tiers sans accord écrit.</li>
        </ul>
        <p>En cas de manquement grave, nous pouvons suspendre l&apos;accès après vous avoir prévenu, ou immédiatement si la sécurité du service est en jeu.</p>
      </Section>

      <Section titre="4. Vos données" >
        <div id="donnees" className="scroll-mt-28" />
        <p>
          <strong>Les données saisies dans votre espace vous appartiennent.</strong> Nous les traitons uniquement pour faire fonctionner
          le service, sur vos instructions, en tant que sous-traitant au sens du RGPD (article 28). À ce titre, nous nous engageons à :
        </p>
        <ul>
          <li>ne pas les utiliser à d&apos;autres fins, ne pas les vendre ni les céder ;</li>
          <li>les garder confidentielles et isolées de celles des autres entreprises ;</li>
          <li>ne faire appel qu&apos;aux prestataires listés dans la <Link href="/confidentialite">politique de confidentialité</Link>, et vous prévenir de tout changement ;</li>
          <li>vous aider à répondre aux demandes des personnes concernées et vous alerter en cas de violation de données ;</li>
          <li>vous permettre de récupérer toutes vos données à tout moment (export complet depuis les réglages).</li>
        </ul>
        <p>
          À la fin de l&apos;abonnement, l&apos;espace repasse sur l&apos;offre gratuite et vos données restent accessibles. Sur simple
          demande du propriétaire, nous supprimons l&apos;espace et ses données sous 30 jours, sauf ce que la loi nous oblige à garder.
        </p>
      </Section>

      <Section titre="5. L'assistant IA">
        <p>
          L&apos;assistant répond à partir de vos données et peut proposer des actions (créer, modifier, envoyer). Aucune action
          n&apos;est faite sans votre confirmation. Ses réponses peuvent contenir des erreurs : vérifiez les montants, les documents et
          les messages avant de les utiliser ou de les envoyer. Chaque usage consomme des crédits selon votre offre.
        </p>
      </Section>

      <Section titre="6. Disponibilité et évolutions">
        <p>
          Nous faisons notre possible pour que {marque.nom} soit disponible en permanence, sans pouvoir le garantir à 100 %
          (maintenance, incident d&apos;un prestataire). Un engagement de disponibilité chiffré n&apos;existe que dans l&apos;offre Entreprise,
          par contrat. Le logiciel évolue : une fonction peut être modifiée ; si une évolution réduit fortement ce que vous payez, vous
          êtes prévenu à l&apos;avance et pouvez résilier.
        </p>
      </Section>

      <Section titre="7. Responsabilité">
        <p>
          Vous restez responsable de ce que vous saisissez et envoyez avec {marque.nom}, notamment vos factures, devis et déclarations.
          Notre responsabilité est limitée aux dommages directs, et au montant payé pour le service au cours des 12 derniers mois.
        </p>
      </Section>

      <Section titre="8. Modification des conditions">
        <p>
          Si ces conditions changent, vous êtes prévenu par e-mail ou dans le logiciel au moins 30 jours avant. Continuer à utiliser
          {` ${marque.nom}`} après cette date vaut acceptation ; sinon, vous pouvez résilier sans frais.
        </p>
      </Section>

      <Section titre="9. Droit applicable">
        <p>
          Ces conditions sont soumises au droit français. En cas de litige entre professionnels, et faute d&apos;accord amiable, le
          tribunal de commerce de <Info valeur={editeur.tribunal} /> est seul compétent.
        </p>
      </Section>
    </PageLegale>
  );
}
