import type { Metadata } from "next";
import Link from "next/link";
import { Info, PageLegale, Section } from "@/components/legal/PageLegale";
import { editeur } from "@/config/legal";
import { marque } from "@/config/marque";
import { joursEssai, offresLogiciel, remiseAnnuelle } from "@/config/logiciel";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: `Prix, essai, paiement, résiliation et remboursement des abonnements ${marque.nom}.`,
};

const GRACE_JOURS = 7;

export default function Cgv() {
  const payantes = offresLogiciel.filter((o) => o.prixMensuel && o.prixMensuel > 0);
  return (
    <PageLegale
      titre="Conditions générales de vente"
      intro={`Comment s'achète un abonnement ${marque.nom} : prix, essai, paiement, résiliation. Elles complètent les CGU.`}
    >
      <Section titre="1. Vendeur et clients">
        <p>
          Le vendeur est <Info valeur={editeur.raisonSociale} />, SIREN <Info valeur={editeur.siren} /> (voir les{" "}
          <Link href="/mentions-legales">mentions légales</Link>). Les abonnements sont réservés aux professionnels. Commander un
          abonnement vaut acceptation de ces conditions, qui l&apos;emportent sur vos propres conditions d&apos;achat.
        </p>
      </Section>

      <Section titre="2. Offres et prix">
        <p>Les prix sont affichés hors taxes, par utilisateur et par mois, la TVA applicable s&apos;ajoutant :</p>
        <ul>
          <li><strong>Gratuit</strong> : 0 €, sans limite de durée, avec les limites indiquées sur la page Tarifs.</li>
          {payantes.map((o) => (
            <li key={o.cle}>
              <strong>{o.nom}</strong> : {o.prixMensuel} € HT par utilisateur et par mois, sans engagement.
            </li>
          ))}
          <li><strong>Entreprise</strong> : sur devis ; le devis signé prévaut sur ces conditions.</li>
        </ul>
        <p>
          L&apos;abonnement annuel coûte {Math.round(remiseAnnuelle * 100)} % de moins et se paie en une fois pour 12 mois. Le détail
          à jour figure sur la page <Link href="/tarifs">Tarifs</Link>. Un changement de prix ne s&apos;applique qu&apos;au renouvellement
          suivant, après vous avoir prévenu au moins 30 jours avant.
        </p>
      </Section>

      <Section titre="3. Essai gratuit">
        <p>
          L&apos;offre Business s&apos;essaie {joursEssai} jours, sans carte bancaire et sans engagement. À la fin de l&apos;essai, sans
          souscription, l&apos;espace passe automatiquement sur l&apos;offre Gratuite : rien ne vous est facturé. Si l&apos;espace dépasse
          alors les limites de l&apos;offre Gratuite (membres, modules), il passe en lecture seule jusqu&apos;à ce que vous choisissiez une
          offre ou reveniez dans les limites. Vos données ne sont pas supprimées.
        </p>
      </Section>

      <Section titre="4. Paiement et factures">
        <ul>
          <li>Paiement par carte bancaire, via notre prestataire Stripe, d&apos;avance pour chaque période (mois ou année).</li>
          <li>Ajouter des utilisateurs ou changer d&apos;offre en cours de période est facturé au prorata.</li>
          <li>Les factures sont disponibles dans le logiciel, page Facturation.</li>
          <li>
            Si un paiement échoue, vous disposez de {GRACE_JOURS} jours pour régulariser, avec un accès normal. Passé ce délai,
            l&apos;espace passe en lecture seule : vos données restent consultables et exportables, et tout se débloque dès le paiement.
          </li>
          <li>
            Tout retard de paiement entraîne des pénalités au taux d&apos;intérêt de la BCE majoré de 10 points, et l&apos;indemnité
            forfaitaire de 40 € pour frais de recouvrement prévue par le Code de commerce.
          </li>
        </ul>
      </Section>

      <Section titre="5. Résiliation">
        <p>
          Vous pouvez résilier à tout moment depuis la page Facturation. La résiliation prend effet à la fin de la période déjà payée ;
          vous gardez l&apos;accès jusque-là, puis l&apos;espace repasse sur l&apos;offre Gratuite. Une période commencée n&apos;est pas
          remboursée, sauf manquement de notre part. Pour l&apos;abonnement annuel, la résiliation prend effet à la fin des 12 mois.
        </p>
      </Section>

      <Section titre="6. Sites web, applications et logos">
        <p>
          La réalisation de sites, d&apos;applications, de logos, ainsi que l&apos;hébergement, les noms de domaine et les e-mails gérés
          pour vous, font l&apos;objet d&apos;un devis. Le devis accepté précise le prix, le contenu, les délais et les conditions de
          paiement ; ces CGV s&apos;appliquent pour le reste. L&apos;aperçu gratuit généré sur le site n&apos;engage à rien.
        </p>
      </Section>

      <Section titre="7. Droit de rétractation">
        <p>
          Les abonnements étant réservés aux professionnels, le droit de rétractation des consommateurs ne s&apos;applique pas, sauf
          pour les professionnels employant au plus cinq salariés qui souscrivent hors de leur activité principale, dans les cas
          prévus par le Code de la consommation. L&apos;essai gratuit permet de tester le logiciel avant tout paiement.
        </p>
      </Section>

      <Section titre="8. Litiges">
        <p>
          Écrivez-nous d&apos;abord : {editeur.email ? <a href={`mailto:${editeur.email}`}>{editeur.email}</a> : <Info valeur={null} />}. Les
          présentes conditions sont soumises au droit français ; à défaut d&apos;accord amiable, le tribunal de commerce de{" "}
          <Info valeur={editeur.tribunal} /> est seul compétent.
        </p>
      </Section>
    </PageLegale>
  );
}
