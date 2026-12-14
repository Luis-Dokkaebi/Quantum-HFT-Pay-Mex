import Link from "next/link";
import { PayMexWordmark } from "./Logo";
import { T } from "./T";
import { DISCLAIMER } from "@/content/legal";

const COLS = [
  { h: { es: "Plataforma", en: "Platform" }, links: [["/alianza", "Alianza", "Alliance"], ["/kiilonova", "Kiilonova", "Kiilonova"], ["/pay-mex", "Pay Mex", "Pay Mex"], ["/technology", "Tecnología", "Technology"], ["/security", "Seguridad", "Security"]] },
  { h: { es: "Soluciones", en: "Solutions" }, links: [["/productos/commerce", "Commerce", "Commerce"], ["/productos/safe", "Safe", "Safe"], ["/productos/financial-infrastructure", "Financial Infrastructure", "Financial Infrastructure"], ["/open-banking", "Open Banking", "Open Banking"], ["/industries", "Industrias", "Industries"]] },
  { h: { es: "Quant Lab", en: "Quant Lab" }, links: [["/quant-lab", "Resumen", "Overview"], ["/quant-lab/mathematical-foundations", "Fundamentos matemáticos", "Mathematical foundations"], ["/quant-lab/market-microstructure", "Microestructura", "Microstructure"], ["/quant-lab/hft", "HFT replay", "HFT replay"], ["/demo", "Demos", "Demos"]] },
  { h: { es: "Inversión", en: "Investment" }, links: [["/venture-studio", "Venture Studio", "Venture Studio"], ["/venture-studio/portfolio", "Portafolio (33)", "Portfolio (33)"], ["/investors", "Inversionistas", "Investors"], ["/investors/2027", "Tesis 2027", "2027 thesis"], ["/data-room", "Data room", "Data room"]] },
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <PayMexWordmark className="wordmark" />
            <p><T es="De información fragmentada a operaciones inteligentes." en="From fragmented information to intelligent operations." /></p>
            <p><Link href="/contact"><T es="Contacto" en="Contact" /></Link> · <Link href="/about"><T es="Nosotros" en="About" /></Link> · <Link href="/legal">Legal</Link></p>
          </div>
          {COLS.map((c) => (
            <div key={c.h.es}>
              <h4><T es={c.h.es} en={c.h.en} /></h4>
              <ul>
                {c.links.map(([href, es, en]) => (
                  <li key={href}><Link href={href}><T es={es} en={en} /></Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-legal">
          <p><T es={DISCLAIMER.es} en={DISCLAIMER.en} /></p>
          <p className="mb0">© 2026 KIILONOVA × PAY MEX — <T es="alianza propuesta; sin acuerdos firmados publicados en este sitio." en="proposed alliance; no signed agreements are published on this site." /></p>
        </div>
      </div>
    </footer>
  );
}
