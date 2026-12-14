import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import { ContactForm } from "@/components/Forms";
import { DATA_ROOM, DATA_ROOM_ROLES } from "@/content/dataroom";

export const metadata: Metadata = { title: "Data room" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Data room" title={<T es="Acceso privado por invitación" en="Private, invitation-only access" />}
        lead={<T es="Permisos por rol, expiración y registro de accesos. Prohibido subir información de terceros sin autorización." en="Role-based permissions, expiry and access logs. Uploading third-party information without authorization is forbidden." />} />
      <Section>
        <div className="split-2">
          <div>
            <div className="card-top"><h2 className="mb0"><T es="Estructura" en="Structure" /></h2><Status s="proto" /></div>
            <div className="table-wrap mt1"><table>
              <thead><tr><th>#</th><th><T es="Carpeta" en="Folder" /></th><th><T es="Estado actual" en="Current state" /></th></tr></thead>
              <tbody>{DATA_ROOM.map((d) => <tr key={d.id}><td>{d.id}</td><td><strong><T es={d.es} en={d.en} /></strong><br /><small>{d.items}</small></td><td>{d.state}</td></tr>)}</tbody>
            </table></div>
            <h3 className="mt2"><T es="Roles y expiración (diseño)" en="Roles and expiry (design)" /></h3>
            <div className="table-wrap"><table>
              <thead><tr><th>Rol</th><th><T es="Carpetas" en="Folders" /></th><th><T es="Expiración" en="Expiry" /></th></tr></thead>
              <tbody>{DATA_ROOM_ROLES.map((r) => <tr key={r.role}><td>{r.role}</td><td>{r.access}</td><td>{r.expiry}</td></tr>)}</tbody>
            </table></div>
            <p className="notice mt1"><T es="Implementación actual: la bóveda (/data-room/vault) está protegida en servidor con credenciales por variable de entorno y queda cerrada si no se configuran. MFA, RBAC por usuario y logs persistentes requieren un proveedor de identidad (pendiente)." en="Current implementation: the vault (/data-room/vault) is server-protected with env-var credentials and stays closed if unset. MFA, per-user RBAC and persistent logs require an identity provider (pending)." /></p>
          </div>
          <div className="card">
            <h2><T es="Solicitar acceso" en="Request access" /></h2>
            <ContactForm kind="dataroom" />
          </div>
        </div>
      </Section>
    </>
  );
}
