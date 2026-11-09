import type { Metadata } from "next";
import { Info, PageLegale, Section } from "@/components/legal/PageLegale";
import { editeur, sousTraitants } from "@/config/legal";
import { marque } from "@/config/marque";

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
      <Section titre="Qui est responsable">
        <p>
          <strong><Info valeur={editeur.raisonSociale} /></strong>, <Info valeur={editeur.adresse} />. Pour toute question ou demande
          sur vos données : {editeur.email ? <a href={`mailto:${editeur.email}`}>{editeur.email}</a> : <Info valeur={null} />}.
        </p>
        <p>
          Deux situations sont différentes :
        </p>
        <ul>
          <li>
            <strong>Votre compte et votre abonnement</strong> (nom, e-mail, entreprise, facturation) : nous en sommes responsables.
          </li>
          <li>
            <strong>Les données que votre entreprise saisit dans le logiciel</strong> (clients, contacts, salariés, factures,
            plannings…) : votre entreprise en est responsable, et nous agissons comme sous-traitant, uniquement sur ses instructions,
            pour fournir le service. Les conditions de cette sous-traitance figurent dans les <a href="/cgu#donnees">CGU</a>.
          </li>
        </ul>
      </Section>

      <Section titre="Ce que nous collectons, et pourquoi">
        <ul>
          <li>
            <strong>Création et gestion du compte</strong> : nom, adresse e-mail, mot de passe (enregistré sous forme chiffrée,
            jamais en clair), entreprise, rôle. Base légale : exécution du contrat.
          </li>
          <li>
            <strong>Abonnement et paiement</strong> : offre choisie, factures, historique des paiements. Les numéros de carte sont
            saisis directement chez Stripe : nous ne les voyons ni ne les stockons. Base légale : contrat et obligations comptables.
          </li>
          <li>
            <strong>Sécurité</strong> : sessions de connexion, adresse IP et navigateur au moment de la connexion, journal d&apos;audit
            des actions. Base légale : intérêt légitime (protéger les comptes et les données).
          </li>
          <li>
            <strong>Statistiques de fréquentation</strong> : pages ouvertes et provenance des visites, mesurées <strong>sans cookie</strong>.
            L&apos;adresse IP sert seulement à calculer un identifiant anonyme renouvelé chaque jour, puis n&apos;est pas conservée.
            Base légale : intérêt légitime (améliorer le service).
          </li>
          <li>
            <strong>Assistant IA</strong> : lorsque vous lui posez une question ou lui confiez un document, le contenu nécessaire est
            transmis à notre fournisseur d&apos;IA pour produire la réponse. Il n&apos;est pas utilisé pour entraîner ses modèles.
          </li>
          <li>
            <strong>Échanges avec nous</strong> : messages envoyés au support ou au service commercial. Base légale : intérêt
            légitime (vous répondre) ou mesures précontractuelles.
          </li>
        </ul>
      </Section>

      <Section titre="Cookies">
        <p>
          Le logiciel n&apos;utilise que des <strong>cookies strictement nécessaires</strong>, ceux qui vous gardent connecté de façon
          sécurisée. Aucun cookie publicitaire, aucun traceur de réseau social, aucune mesure d&apos;audience par
          cookie. C&apos;est pourquoi aucune bannière de consentement ne vous est demandée.
        </p>
        <p>
          Sur ce site, l&apos;aperçu gratuit de site et la démonstration de l&apos;espace client gardent leurs données dans votre
          navigateur (stockage local) : elles ne nous sont pas envoyées et vous pouvez les effacer depuis votre navigateur.
        </p>
      </Section>

      <Section titre="Combien de temps">
        <ul>
          <li>Compte : tant qu&apos;il est actif. À la suppression, le compte est anonymisé et ses sessions et connexions effacées.</li>
          <li>Éléments mis à la corbeille : supprimés définitivement au bout de 30 jours.</li>
          <li>Factures et pièces comptables de votre abonnement : 10 ans (obligation légale).</li>
          <li>Données d&apos;un espace d&apos;entreprise : pendant l&apos;abonnement, puis selon les <a href="/cgu#donnees">CGU</a>.</li>
          <li>Messages au support : 3 ans après le dernier échange.</li>
        </ul>
      </Section>

      <Section titre="Qui y a accès">
        <p>
          Seules les personnes de votre entreprise, selon les rôles que vous leur donnez. Chaque entreprise est isolée des autres
          jusque dans la base de données. Notre équipe n&apos;accède à un espace que pour l&apos;assistance, et chaque accès est
          inscrit dans le journal d&apos;audit de l&apos;espace.
        </p>
        <p>Nous faisons appel à ces prestataires, chacun lié par un contrat de sous-traitance :</p>
        <ul>
          {sousTraitants.map((s) => (
            <li key={s.nom}>
              <strong>{s.nom}</strong> : {s.role}. {s.lieu === "à compléter" ? <Info valeur={null} /> : s.lieu}.
            </li>
          ))}
        </ul>
        <p>
          Lorsque des données sortent de l&apos;Union européenne, ce transfert est encadré par les clauses contractuelles types de la
          Commission européenne ou par le cadre de protection des données UE–États-Unis.
        </p>
      </Section>

      <Section titre="Vos droits">
        <p>
          Vous pouvez à tout moment accéder à vos données, les corriger, les effacer, en limiter l&apos;utilisation, vous opposer à
          un traitement fondé sur l&apos;intérêt légitime, et les récupérer dans un format réutilisable. Dans le logiciel, l&apos;export
          complet de l&apos;espace et la suppression du compte sont disponibles dans les réglages, sans nous écrire.
        </p>
        <p>
          Pour toute autre demande : {editeur.email ? <a href={`mailto:${editeur.email}`}>{editeur.email}</a> : <Info valeur={null} />}.
          Nous répondons sous un mois. Si notre réponse ne vous satisfait pas, vous pouvez saisir la CNIL (
          <a href="https://www.cnil.fr/fr/plaintes">cnil.fr</a>).
        </p>
      </Section>

      <Section titre="Sécurité">
        <p>
          Connexions chiffrées (HTTPS), mots de passe chiffrés, double authentification disponible, limitation des tentatives de
          connexion et journal d&apos;audit. En cas de violation de données vous concernant, nous
          vous prévenons dans les délais prévus par le RGPD.
        </p>
      </Section>
    </PageLegale>
  );
}
