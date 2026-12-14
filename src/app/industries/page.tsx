import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";

export const metadata: Metadata = { title: "Industrias" };

const IND = [
  { es: "Importadores y comercio exterior", en: "Importers and foreign trade", d: { es: "Costo aterrizado, expediente, FX, retrasos.", en: "Landed cost, file, FX, delays." }, links: [["/productos/trade", "Pay Mex Trade"], ["/productos/commerce", "Commerce"], ["/demo#importacion", "Demo 2"]] },
  { es: "Manufactura y distribución", en: "Manufacturing and distribution", d: { es: "Gobernanza de datos de producto, inventario y coberturas de insumos.", en: "Product data governance, inventory and input hedging." }, links: [["/productos/solution", "Solution"], ["/demo#gobernanza", "Demo 6"]] },
  { es: "PyMEs y tesorerías", en: "SMEs and treasuries", d: { es: "Conciliación, previsión de caja y exposición cambiaria.", en: "Reconciliation, cash forecasting and FX exposure." }, links: [["/open-banking", "Open Banking"], ["/demo#fx", "Demo 3"]] },
  { es: "Fondos cuantitativos", en: "Quantitative funds", d: { es: "Research OS, microestructura, riesgo de cola, calidad de datos.", en: "Research OS, microstructure, tail risk, data quality." }, links: [["/quant-lab", "Quant Lab"], ["/demo#research", "Demo 4"]] },
  { es: "Family offices", en: "Family offices", d: { es: "Exposición consolidada y escenarios sujetos a mandato.", en: "Consolidated exposure and mandate-bound scenarios." }, links: [["/venture-studio/portfolio", "#5"], ["/demo#graph", "Demo 7"]] },
  { es: "Activos digitales e infraestructura", en: "Digital assets and infrastructure", d: { es: "Riesgo de tesorería digital, verificación formal, contraparte.", en: "Digital treasury risk, formal verification, counterparty." }, links: [["/venture-studio/portfolio", "#3 · #21"]] },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow={<T es="Industrias" en="Industries" />} title={<T es="Dónde aplicamos la plataforma" en="Where the platform applies" />}
        lead={<T es="Segmentos objetivo a validar. No se declaran clientes en ninguno." en="Target segments to validate. No clients are claimed in any of them." />} />
      <Section>
        <div className="grid g3">
          {IND.map((x) => (
            <div key={x.es} className="card">
              <h3><T es={x.es} en={x.en} /></h3>
              <p className="muted"><T es={x.d.es} en={x.d.en} /></p>
              <div className="pill-list">{x.links.map(([h, l]) => <Link key={h + l} className="tag" href={h}>{l}</Link>)}</div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
