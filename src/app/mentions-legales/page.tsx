import type { Metadata } from "next";
import Link from "next/link";
import { Info, PageLegale, Section } from "@/components/legal/PageLegale";
import { editeur, hebergeur } from "@/config/legal";
import { marque } from "@/config/marque";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Éditeur, hébergeur et propriété intellectuelle du site et du logiciel ${marque.nom}.`,
};

export default function MentionsLegales() {
  return (
    <PageLegale titre="Mentions légales">
      <Section titre="Éditeur">
        <p>
          Le site {marque.domaine} et le logiciel {marque.nom} sont édités par <strong><Info valeur={editeur.raisonSociale} /></strong>,{" "}
          <Info valeur={editeur.forme} />
          {editeur.capital && <> au capital de {editeur.capital}</>}.
        </p>
        <ul>
          <li>SIREN : <Info valeur={editeur.siren} />{editeur.rcs && <> ({editeur.rcs})</>}</li>
          <li>TVA intracommunautaire : <Info valeur={editeur.tva} /></li>
          <li>Adresse : <Info valeur={editeur.adresse} /></li>
          <li>
            E-mail : {editeur.email ? <a href={`mailto:${editeur.email}`}>{editeur.email}</a> : <Info valeur={null} />}
          </li>
          {editeur.telephone && <li>Téléphone : {editeur.telephone}</li>}
          <li>Directeur ou directrice de la publication : <Info valeur={editeur.directeurPublication} /></li>
        </ul>
      </Section>

      <Section titre="Hébergeur">
        <p>
          <strong>{hebergeur.nom}</strong>, {hebergeur.adresse}, <a href={hebergeur.site}>{hebergeur.site.replace("https://", "")}</a>.
        </p>
      </Section>

      <Section titre="Propriété intellectuelle">
        <p>
          Le nom {marque.nom}, le logo, les textes, les visuels, la vidéo et le logiciel sont la propriété de l&apos;éditeur. Toute
          reproduction, même partielle, sans autorisation écrite est interdite. Les données que vous saisissez dans le logiciel
          restent les vôtres.
        </p>
        <p>
          Les chiffres, noms d&apos;entreprises et factures visibles dans les captures et démonstrations du site sont fictifs.
        </p>
      </Section>

      <Section titre="Données personnelles et cookies">
        <p>
          Ce que nous collectons, pourquoi et pendant combien de temps : voir la <Link href="/confidentialite">politique de confidentialité</Link>.
        </p>
      </Section>

      <Section titre="Médiation de la consommation">
        <p>
          {marque.nom} s&apos;adresse aux professionnels (entreprises, indépendants, associations). Si vous utilisez le service à titre
          personnel et qu&apos;un litige n&apos;a pas pu être réglé avec nous, vous pouvez recourir gratuitement à un médiateur de la
          consommation ou à la plateforme européenne de règlement des litiges.
        </p>
      </Section>
    </PageLegale>
  );
}
