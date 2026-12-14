import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { DATA_ROOM } from "@/content/dataroom";

export const metadata: Metadata = { title: "Bóveda", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <PageHero eyebrow={<T es="Bóveda privada" en="Private vault" />} title="Data room" lead={<T es="Documentos confidenciales. Acceso registrado." en="Confidential documents. Access is logged." />} />
      <Section>
        <ul className="grid g3 clean">
          {DATA_ROOM.map((d) => <li key={d.id} className="card"><span className="eyebrow">{d.id}</span><h3><T es={d.es} en={d.en} /></h3><p className="muted mb0">{d.state}</p></li>)}
        </ul>
        <h2 className="mt2">09 · Partnerships — <T es="propuestas no firmadas" en="unsigned proposals" /></h2>
        <Link className="card link" href="/data-room/vault/propuesta-2027">
          <h3><T es="Propuesta de colaboración estratégica 2027 (borrador privado)" en="2027 strategic collaboration proposal (private draft)" /></h3>
          <p className="muted mb0"><T es="No enviada. Requiere revisión y autorización antes de cualquier uso." en="Not sent. Requires review and authorization before any use." /></p>
        </Link>
      </Section>
    </>
  );
}
