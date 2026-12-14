import Link from "next/link";
import { T } from "@/components/T";

export default function NotFound() {
  return (
    <section className="section"><div className="container">
      <h1><T es="Página no encontrada" en="Page not found" /></h1>
      <p><Link href="/"><T es="Volver al inicio" en="Back to home" /></Link></p>
    </div></section>
  );
}
