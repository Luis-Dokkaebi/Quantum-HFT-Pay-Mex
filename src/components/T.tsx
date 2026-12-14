import type { ReactNode } from "react";

/**
 * Bilingual text. Both languages render on the server; CSS shows the active one
 * (html[data-lang]). Keeps pages as server components with no hydration mismatch.
 */
export function T({ es, en }: { es: ReactNode; en?: ReactNode }) {
  if (en === undefined) return <>{es}</>;
  return (
    <>
      <span className="i-es" lang="es">{es}</span>
      <span className="i-en" lang="en">{en}</span>
    </>
  );
}

export type Bi = { es: string; en: string };
export function B({ t }: { t: Bi | string }) {
  if (typeof t === "string") return <>{t}</>;
  return <T es={t.es} en={t.en} />;
}
