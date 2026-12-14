import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import { PRODUCTS, productBySlug } from "@/content/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  return { title: p?.name ?? "Producto" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHero crumbs={[{ href: "/pay-mex", label: "Pay Mex" }]} eyebrow={<Status s={p.status} />} title={p.name} lead={<T es={p.tagline.es} en={p.tagline.en} />} />
      <Section>
        <div className="split-2">
          <div>
            <h2><T es="Problema" en="Problem" /></h2>
            <p><T es={p.problem.es} en={p.problem.en} /></p>
            <h2><T es="Cómo funciona" en="How it works" /></h2>
            <ol className="steps" style={{ flexDirection: "column", alignItems: "flex-start" }}>
              {p.how.map((h) => <li key={h.es} style={{ borderRadius: 12 }}><T es={h.es} en={h.en} /></li>)}
            </ol>
          </div>
          <div className="card">
            <dl className="kv">
              <dt><T es="Cliente" en="Customer" /></dt><dd><T es={p.customer.es} en={p.customer.en} /></dd>
              <dt><T es="Monetización" en="Monetization" /></dt><dd><T es={p.monetization.es} en={p.monetization.en} /></dd>
              <dt>KPI</dt><dd>{p.kpis.map((k) => <span key={k.es} className="tag"><T es={k.es} en={k.en} /></span>)}</dd>
              <dt><T es="Agentes" en="Agents" /></dt><dd>{p.agents.map((a) => <span key={a} className="tag">{a}</span>)}</dd>
              <dt><T es="Estado" en="Status" /></dt><dd><Status s={p.status} /></dd>
            </dl>
            <div className="notice risk"><strong><T es="Regulatorio: " en="Regulatory: " /></strong><T es={p.regulatory.es} en={p.regulatory.en} /></div>
            {p.demo && <Link className="btn btn-outline" href={p.demo.href}><T es={p.demo.label.es} en={p.demo.label.en} /></Link>}
          </div>
        </div>
      </Section>
      <Section variant="alt">
        <h2><T es="Otras soluciones" en="Other solutions" /></h2>
        <div className="tabs">{PRODUCTS.filter((x) => x.slug !== p.slug).map((x) => <Link key={x.slug} href={`/productos/${x.slug}`}>{x.name}</Link>)}</div>
        <Link href="/contact#piloto" className="btn btn-primary"><T es="Proponer un piloto" en="Propose a pilot" /></Link>
      </Section>
    </>
  );
}
