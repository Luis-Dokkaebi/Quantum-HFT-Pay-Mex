import Link from "next/link";
import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, lead, crumbs, children }: {
  eyebrow?: ReactNode; title: ReactNode; lead?: ReactNode;
  crumbs?: { href: string; label: ReactNode }[]; children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        {crumbs && (
          <nav className="crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={c.href}>{i > 0 && " / "}<Link href={c.href}>{c.label}</Link></span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function Section({ children, variant, id, labelledBy }: { children: ReactNode; variant?: "alt" | "dark"; id?: string; labelledBy?: string }) {
  return (
    <section className={`section ${variant ?? ""}`} id={id} aria-labelledby={labelledBy}>
      <div className="container">{children}</div>
    </section>
  );
}
