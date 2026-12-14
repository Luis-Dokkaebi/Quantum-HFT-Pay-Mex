"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PayMexIcon } from "./Logo";
import { NAV } from "@/content/nav";

type Lang = "es" | "en";

export function Header() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("es");
  const pathname = usePathname();

  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    const initial: Lang = saved === "en" ? "en" : "es";
    setLang(initial);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang === "en" ? "en" : "es-MX";
  }, [lang]);

  useEffect(() => setOpen(false), [pathname]);

  const toggleLang = () => {
    const next: Lang = lang === "es" ? "en" : "es";
    window.localStorage.setItem("lang", next);
    setLang(next);
  };

  return (
    <header className="site-header">
      <div className="container bar">
        <Link href="/" className="brand" aria-label="KIILONOVA × PAY MEX — inicio">
          <PayMexIcon />
          <span>KIILONOVA <span className="x">×</span> PAY MEX</span>
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>
          {open ? "✕" : "☰"} <span className="i-es">Menú</span><span className="i-en">Menu</span>
        </button>
        <nav id="main-nav" className={`nav ${open ? "open" : ""}`} aria-label="Principal">
          {NAV.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname?.startsWith(n.match ?? n.href);
            return (
              <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}>
                <span className="i-es">{n.es}</span><span className="i-en">{n.en}</span>
              </Link>
            );
          })}
          <button className="lang-toggle" onClick={toggleLang} aria-label={lang === "es" ? "Switch to English" : "Cambiar a español"}>
            {lang === "es" ? "EN" : "ES"}
          </button>
        </nav>
      </div>
    </header>
  );
}
