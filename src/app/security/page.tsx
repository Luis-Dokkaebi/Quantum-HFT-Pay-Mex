import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import type { StatusKey } from "@/content/status";
import { LEGAL_FRAMEWORK } from "@/content/legal";

export const metadata: Metadata = { title: "Seguridad" };

const CONTROLS: { es: string; en: string; s: StatusKey; note: string }[] = [
  { es: "MFA para áreas privadas", en: "MFA for private areas", s: "dev", note: "Pendiente: proveedor de identidad. Hoy la bóveda usa credenciales por variable de entorno." },
  { es: "RBAC y mínimo privilegio", en: "RBAC and least privilege", s: "dev", note: "Roles del data room definidos en docs; enforcement pendiente de IdP." },
  { es: "Cifrado en tránsito", en: "Encryption in transit", s: "real", note: "HTTPS en Vercel + HSTS configurado en next.config.ts." },
  { es: "Cifrado en reposo", en: "Encryption at rest", s: "vision", note: "Aplica cuando exista almacenamiento; hoy los formularios no almacenan datos." },
  { es: "Gestión de secretos", en: "Secrets management", s: "proto", note: "Solo variables de entorno; .env excluido de git; .env.example sin valores." },
  { es: "Separación dev/staging/producción", en: "Dev/staging/prod separation", s: "proto", note: "Preview y Production de Vercel; datos reales no existen en ningún entorno." },
  { es: "Logs de auditoría", en: "Audit logs", s: "demo", note: "Cadena de hashes ilustrada en Demo 1; ledger real pendiente." },
  { es: "Cabeceras de seguridad", en: "Security headers", s: "real", note: "nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, HSTS." },
  { es: "Validación de entrada y rate limit en formularios", en: "Form input validation and rate limit", s: "proto", note: "Zod en servidor, honeypot, límite por IP en memoria (por instancia)." },
  { es: "Control humano para acciones críticas", en: "Human control for critical actions", s: "proto", note: "Kill switch con reset humano y gateway solo-paper en engine/rust." },
  { es: "Límites pre-trade / post-trade", en: "Pre-/post-trade limits", s: "proto", note: "Risk Gate con 10 controles y pruebas de propiedad." },
  { es: "Versionado de modelos y políticas", en: "Model and policy versioning", s: "demo", note: "Flujo en Demo 4; registro real pendiente." },
  { es: "Revisión de dependencias y supply chain", en: "Dependency and supply-chain review", s: "proto", note: "npm audit sin vulnerabilidades al cierre de esta etapa; Rust sin dependencias externas." },
  { es: "Pruebas de penetración", en: "Penetration testing", s: "vision", note: "Antes de manejar datos de clientes." },
  { es: "Backups, recuperación, aislamiento de clientes, retención y eliminación", en: "Backups, recovery, tenant isolation, retention and deletion", s: "vision", note: "Aplican al existir plataforma con datos." },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow={<T es="Seguridad" en="Security" />} title={<T es="Seguridad, cumplimiento y gobernanza" en="Security, compliance and governance" />}
        lead={<T es="Estado honesto de cada control. No se promete seguridad absoluta." en="Honest status of each control. No absolute security is promised." />} />
      <Section>
        <div className="table-wrap"><table>
          <thead><tr><th><T es="Control" en="Control" /></th><th><T es="Estado" en="Status" /></th><th><T es="Detalle" en="Detail" /></th></tr></thead>
          <tbody>{CONTROLS.map((c) => <tr key={c.es}><td><T es={c.es} en={c.en} /></td><td><Status s={c.s} /></td><td>{c.note}</td></tr>)}</tbody>
        </table></div>
      </Section>
      <Section variant="alt">
        <h2><T es="Marco legal para revisión especializada" en="Legal framework for specialist review" /></h2>
        <div className="pill-list">{LEGAL_FRAMEWORK.map((l) => <span key={l.es} className="tag"><T es={l.es} en={l.en} /></span>)}</div>
        <p className="mt1 muted"><T es="Ninguna licencia o autorización se declara obtenida. Cada vertical lista sus dependencias regulatorias en su ficha." en="No license or authorization is claimed as obtained. Each vertical lists its regulatory dependencies in its card." /></p>
      </Section>
    </>
  );
}
