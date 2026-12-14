import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { PortfolioExplorer } from "@/components/PortfolioExplorer";

export const metadata: Metadata = { title: "Portafolio de 33 oportunidades" };

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ href: "/venture-studio", label: "Venture Studio" }]} eyebrow={<T es="Portafolio" en="Portfolio" />}
        title={<T es="33 oportunidades para explorar y comparar" en="33 opportunities to explore and compare" />}
        lead={<T es="Cada ficha: problema, hipótesis, producto, cliente, datos, agentes, método cuantitativo, modelo de ingresos, KPI, riesgos, MVP y dependencias regulatorias. Fichas detalladas en español; nombres y tesis bilingües." en="Each card: problem, hypothesis, product, customer, data, agents, quant method, revenue model, KPI, risks, MVP and regulatory dependencies. Detailed cards in Spanish; names and theses bilingual." />} />
      <Section><PortfolioExplorer /></Section>
    </>
  );
}
