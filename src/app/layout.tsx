import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Quantum-HFT-Pay-Mex — KIILONOVA × PAY MEX", template: "%s · KIILONOVA × PAY MEX" },
  description: "Inteligencia semántica autoevolutiva e infraestructura para comercio, finanzas operativas y transformación empresarial. Alianza propuesta; demos con datos sintéticos.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0b1b33", width: "device-width", initialScale: 1 };

// Applies the saved language before paint to avoid a flash of the wrong language.
const LANG_BOOT = `try{var l=localStorage.getItem('lang');document.documentElement.dataset.lang=l==='en'?'en':'es';}catch(e){document.documentElement.dataset.lang='es';}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" data-lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} />
      </head>
      <body>
        <a href="#main" className="skip">Saltar al contenido</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
