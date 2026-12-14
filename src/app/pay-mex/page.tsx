import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import { PayMexWordmark } from "@/components/Logo";
import { PRODUCTS } from "@/content/products";

export const metadata: Metadata = { title: "Pay Mex" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow={<T es="Plataforma comercial y de operación" en="Commercial and operating platform" />} title="Pay Mex"
        lead={<T es="Convierte inteligencia en comercio internacional, sourcing, coordinación de importaciones, infraestructura operativa y soluciones empresariales." en="Turns intelligence into international trade, sourcing, import coordination, operating infrastructure and business solutions." />}>
        <PayMexWordmark className="wordmark" />
      </PageHero>
      <Section>
        <div className="notice risk">
          <T es="Pay Mex no se presenta como banco, aseguradora, casa de bolsa, custodio, transmisor de dinero ni fondo regulado. Cualquier servicio que requiera autorización se prestará únicamente mediante entidades debidamente autorizadas y bajo los contratos correspondientes." en="Pay Mex is not presented as a bank, insurer, broker-dealer, custodian, money transmitter or regulated fund. Any service that requires authorization will be provided only through duly authorized entities under the corresponding contracts." />
        </div>
        <div className="grid g3 mt1">
          {PRODUCTS.map((p) => (
            <Link key={p.slug} href={`/productos/${p.slug}`} className="card link">
              <div className="card-top"><span className="eyebrow mb0">{p.letter}</span><Status s={p.status} /></div>
              <h3>{p.name}</h3>
              <p className="muted"><T es={p.tagline.es} en={p.tagline.en} /></p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
