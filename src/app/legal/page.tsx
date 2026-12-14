import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { DISCLAIMER, LEGAL_FRAMEWORK } from "@/content/legal";
import { TruthTable } from "@/components/TruthTable";

export const metadata: Metadata = { title: "Legal" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<T es="Avisos legales y de veracidad" en="Legal and truthfulness notices" />} />
      <Section>
        <h2><T es="Aviso general" en="General notice" /></h2>
        <p><T es={DISCLAIMER.es} en={DISCLAIMER.en} /></p>
        <h2><T es="Naturaleza de Pay Mex" en="Nature of Pay Mex" /></h2>
        <p><T es="Pay Mex no es banco, aseguradora, casa de bolsa, custodio, transmisor de dinero ni fondo regulado, y no se presenta como tal. Servicios regulados solo mediante entidades autorizadas." en="Pay Mex is not a bank, insurer, broker-dealer, custodian, money transmitter or regulated fund, and does not present itself as one. Regulated services only through authorized entities." /></p>
        <h2><T es="Terceros mencionados" en="Third parties mentioned" /></h2>
        <p><T es="La mención de personas o instituciones no implica respaldo, relación, inversión ni aceptación. Ningún tercero ha aceptado, invertido ni asesora a la alianza según este sitio." en="Mentioning people or institutions does not imply endorsement, relationship, investment or acceptance. According to this site, no third party has accepted, invested in or advises the alliance." /></p>
        <h2><T es="Privacidad" en="Privacy" /></h2>
        <p><T es="Los formularios públicos no solicitan información bancaria, claves, credenciales, secretos ni datos personales sensibles. En staging los envíos se validan y no se almacenan. El aviso de privacidad definitivo se publicará con revisión legal antes de almacenar datos." en="Public forms do not request banking information, passwords, credentials, secrets or sensitive personal data. In staging, submissions are validated and not stored. The final privacy notice will be published after legal review before any data is stored." /></p>
        <h2><T es="Marco legal para revisión" en="Legal framework for review" /></h2>
        <ul>{LEGAL_FRAMEWORK.map((l) => <li key={l.es}><T es={l.es} en={l.en} /></li>)}</ul>
      </Section>
      <Section variant="alt">
        <h2><T es="Registro de estado" en="Status register" /></h2>
        <TruthTable />
      </Section>
    </>
  );
}
