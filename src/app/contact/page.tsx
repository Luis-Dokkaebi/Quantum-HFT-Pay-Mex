import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Contacto" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow={<T es="Contacto" en="Contact" />} title={<T es="Conversemos con evidencia" en="Let's talk with evidence" />}
        lead={<T es="Solicita una reunión o propón un piloto con datos autorizados, benchmarks acordados y responsables claros." en="Request a meeting or propose a pilot with authorized data, agreed benchmarks and clear owners." />} />
      <Section>
        <div className="split-2">
          <div className="card" id="reunion"><h2><T es="Solicitar reunión" en="Request a meeting" /></h2><ContactForm kind="meeting" /></div>
          <div className="card" id="piloto"><h2><T es="Proponer piloto" en="Propose a pilot" /></h2><ContactForm kind="pilot" /></div>
        </div>
      </Section>
    </>
  );
}
