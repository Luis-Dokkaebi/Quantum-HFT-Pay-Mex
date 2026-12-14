import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { PayMexWordmark } from "@/components/Logo";

export const metadata: Metadata = { title: "Nosotros" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow={<T es="Nosotros" en="About" />} title="KIILONOVA × PAY MEX"
        lead={<T es="Una alianza propuesta entre un motor de agentes semánticos y una plataforma de comercio e infraestructura empresarial." en="A proposed alliance between a semantic-agent engine and a commerce and business-infrastructure platform." />} />
      <Section>
        <div className="split-2">
          <div>
            <h2><T es="Lo que creemos" en="What we believe" /></h2>
            <p><T es="Primero demostrar, después escalar. La sofisticación debe traducirse en ventaja comprobable; la jerga no sustituye al producto." en="Prove first, scale later. Sophistication must translate into verifiable advantage; jargon does not replace product." /></p>
            <h2><T es="Equipo" en="Team" /></h2>
            <p><T es="Perfiles, cargos y trayectorias se publicarán una vez verificados y con autorización expresa de cada persona. Este sitio no presenta biografías no verificadas ni insinúa respaldo de instituciones." en="Profiles, roles and track records will be published once verified and with each person's express authorization. This site does not present unverified biographies or imply institutional endorsement." /></p>
            <Link className="btn btn-outline" href="/contact"><T es="Contacto" en="Contact" /></Link>
          </div>
          <div className="card" style={{ background: "#fff" }}>
            <span className="eyebrow"><T es="Marca" en="Brand" /></span>
            <PayMexWordmark className="wordmark dark-ink" />
            <p className="muted mb0"><T es="Logotipo PAYMEX BTC recreado en vector a partir del material proporcionado. Reemplazar por los archivos maestros de marca cuando estén disponibles." en="PAYMEX BTC logo recreated in vector from the supplied material. Replace with master brand files when available." /></p>
          </div>
        </div>
      </Section>
    </>
  );
}
