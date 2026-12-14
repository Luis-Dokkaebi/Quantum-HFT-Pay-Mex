"use client";
import { useState } from "react";
import { L } from "./demos/SimNotice";

type FieldDef = { name: string; es: string; en: string; type?: "text" | "email" | "textarea" | "select"; options?: string[] };
type Kind = "meeting" | "dataroom" | "pilot";

const DEFS: Record<Kind, { fields: FieldDef[]; consentName: string; consentEs: string; consentEn: string }> = {
  meeting: {
    fields: [
      { name: "name", es: "Nombre", en: "Name" }, { name: "company", es: "Empresa", en: "Company" }, { name: "role", es: "Cargo", en: "Role" },
      { name: "email", es: "Correo corporativo", en: "Corporate email", type: "email" },
      { name: "interest", es: "Interés", en: "Interest", type: "select", options: ["Pay Mex Commerce / Trade", "FX Shield", "Quant Research OS", "Market Microstructure Lab", "Data governance", "Inversión 2027", "Otro"] },
      { name: "challenge", es: "Reto", en: "Challenge", type: "textarea" },
    ], consentName: "consent", consentEs: "Acepto que usen estos datos solo para responder esta solicitud.", consentEn: "I agree these data are used only to answer this request.",
  },
  dataroom: {
    fields: [
      { name: "name", es: "Nombre", en: "Name" }, { name: "organization", es: "Organización", en: "Organization" },
      { name: "email", es: "Correo", en: "Email", type: "email" }, { name: "role", es: "Rol", en: "Role" }, { name: "reason", es: "Motivo", en: "Reason", type: "textarea" },
    ], consentName: "accept", consentEs: "Acepto las condiciones de confidencialidad del data room.", consentEn: "I accept the data room confidentiality terms.",
  },
  pilot: {
    fields: [
      { name: "problem", es: "Problema", en: "Problem", type: "textarea" }, { name: "systems", es: "Sistemas actuales", en: "Current systems" },
      { name: "data", es: "Datos disponibles (descripción, no adjuntar datos)", en: "Available data (describe, do not attach data)" },
      { name: "outcome", es: "Resultado esperado", en: "Expected outcome" }, { name: "owner", es: "Responsable", en: "Owner" },
      { name: "horizon", es: "Horizonte", en: "Horizon" }, { name: "email", es: "Correo de contacto", en: "Contact email", type: "email" },
    ], consentName: "consent", consentEs: "Acepto que usen estos datos solo para evaluar el piloto.", consentEn: "I agree these data are used only to assess the pilot.",
  },
};

const ERRORS: Record<string, [string, string]> = {
  validation_failed: ["Revisa los campos obligatorios.", "Check the required fields."],
  sensitive_data_not_allowed: ["No incluyas datos bancarios, claves, credenciales ni secretos.", "Do not include banking data, passwords, credentials or secrets."],
  rate_limited: ["Demasiados envíos. Intenta en un minuto.", "Too many submissions. Try again in a minute."],
  network: ["No se pudo enviar. Revisa tu conexión.", "Could not send. Check your connection."],
};

export function ContactForm({ kind }: { kind: Kind }) {
  const def = DEFS[kind];
  const [state, setState] = useState<{ status: "idle" | "sending" | "ok" | "err"; msg?: [string, string] }>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body: Record<string, unknown> = {};
    def.fields.forEach((f) => { body[f.name] = String(fd.get(f.name) ?? ""); });
    body[def.consentName] = fd.get(def.consentName) === "on";
    body.website = String(fd.get("website") ?? "");
    setState({ status: "sending" });
    try {
      const r = await fetch(`/api/forms/${kind}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const j = (await r.json()) as { success: boolean; data?: { mode?: string }; error: string | null };
      if (j.success) {
        const staging = j.data?.mode === "staging";
        setState({ status: "ok", msg: staging ? ["Recibido y validado. Modo staging: no se almacenó ni envió (destino pendiente de configurar).", "Received and validated. Staging mode: not stored or sent (destination not yet configured)."] : ["Recibido. Te contactaremos.", "Received. We will contact you."] });
        if (!staging) form.reset();
      } else setState({ status: "err", msg: ERRORS[j.error ?? ""] ?? ["Error al enviar.", "Submission error."] });
    } catch { setState({ status: "err", msg: ERRORS.network }); }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      {def.fields.map((f) => (
        <label key={f.name}><L es={f.es} en={f.en} />
          {f.type === "textarea" ? <textarea name={f.name} required maxLength={2000} />
            : f.type === "select" ? <select name={f.name} required defaultValue=""><option value="" disabled>—</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
            : <input name={f.name} type={f.type ?? "text"} required maxLength={200} autoComplete={f.type === "email" ? "email" : "off"} />}
        </label>
      ))}
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="check"><input type="checkbox" name={def.consentName} required /><span><L es={def.consentEs} en={def.consentEn} /></span></label>
      <small><L es="No envíes información bancaria, claves, credenciales, secretos ni datos personales sensibles." en="Do not send banking information, passwords, credentials, secrets or sensitive personal data." /></small>
      <button className="btn btn-primary" type="submit" disabled={state.status === "sending"}><L es="Enviar" en="Submit" /></button>
      {state.msg && <p className={`form-msg ${state.status === "ok" ? "ok" : "err"}`} role="status"><L es={state.msg[0]} en={state.msg[1]} /></p>}
    </form>
  );
}
