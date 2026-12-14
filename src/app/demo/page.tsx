import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { DEMOS } from "@/content/demos";
import { DocDemo } from "@/components/demos/DocDemo";
import { LandedCostDemo } from "@/components/demos/LandedCostDemo";
import { FxDemo } from "@/components/demos/FxDemo";
import { ResearchDemo } from "@/components/demos/ResearchDemo";
import { OrderBookDemo } from "@/components/demos/OrderBookDemo";
import { GovernanceDemo } from "@/components/demos/GovernanceDemo";
import { RiskGraphDemo } from "@/components/demos/RiskGraphDemo";

export const metadata: Metadata = { title: "Demos" };

const COMPONENTS: Record<string, React.ComponentType> = {
  documento: DocDemo, importacion: LandedCostDemo, fx: FxDemo, research: ResearchDemo, hft: OrderBookDemo, gobernanza: GovernanceDemo, graph: RiskGraphDemo,
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Demo" title={<T es="Demostraciones interactivas" en="Interactive demonstrations" />}
        lead={<T es="Siete simulaciones con datos sintéticos y semilla fija. Ninguna se conecta a mercados, bancos, aduanas ni proveedores reales." en="Seven simulations with seeded synthetic data. None connects to real markets, banks, customs or providers." />}>
        <nav className="tabs" aria-label="Demos">
          {DEMOS.map((d) => <a key={d.id} href={`#${d.id}`} style={{ background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,.3)" }}>{d.n}. <T es={d.title.es} en={d.title.en} /></a>)}
        </nav>
      </PageHero>
      {DEMOS.map((d, i) => {
        const C = COMPONENTS[d.id];
        return (
          <Section key={d.id} id={d.id} variant={i % 2 ? "alt" : undefined} labelledBy={`h-${d.id}`}>
            <span className="eyebrow">Demo {d.n}</span>
            <h2 id={`h-${d.id}`}><T es={d.title.es} en={d.title.en} /></h2>
            <p className="muted"><T es={d.flow.es} en={d.flow.en} /></p>
            <C />
          </Section>
        );
      })}
    </>
  );
}
