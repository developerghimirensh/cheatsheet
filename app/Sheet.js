"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Blocks from "./Blocks";

export default function Sheet({ title, theme, topics }) {
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(topics[0].id);

  const text = (t) => [t.title, ...t.blocks.map((b) => (b.type === "code" ? b.text : b.items.join(" ")))].join(" ").toLowerCase();
  const shown = topics.filter((t) => text(t).includes(q.trim().toLowerCase()));
  const parts = [...new Set(shown.map((t) => t.part))];
  const number = (t) => topics.indexOf(t) + 1;

  useEffect(() => {
    const onScroll = () => {
      const all = [...document.querySelectorAll("section")];
      const current = all.filter((s) => s.getBoundingClientRect().top < 140).at(-1) || all[0];
      if (current) setActive(current.id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [q]);

  function copy(code) {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(code);
      setTimeout(() => setCopied(""), 1500);
    });
  }

  return (
    <div className={`layout ${theme}`}>
      <div className="progress" />
      <aside className={open ? "side open" : "side"}>
        <Link href="/" className="brand">Cheatsheets</Link>
        <input aria-label="Search" placeholder="Search topics and code" value={q} onChange={(e) => setQ(e.target.value)} />
        <nav aria-label="Sheets and topics">
          {theme === "nextjs" && <Link href="/django/" className="sheet">Django</Link>}
          <Link href={`/${theme}/`} className="sheet current" aria-current="page">{theme === "django" ? "Django" : "Next.js"}</Link>
          <div className="nested">
          {parts.map((p) => (
            <details key={p} open={q !== "" || shown.some((t) => t.part === p && t.id === active) || undefined}>
              <summary>{p}</summary>
              {shown.filter((t) => t.part === p).map((t) => (
                <a key={t.id} href={"#" + t.id} className={active === t.id ? "on" : ""} onClick={() => setOpen(false)}>
                  <span>{number(t)}</span>{t.title}
                </a>
              ))}
            </details>
          ))}
          </div>
          {theme === "django" && <Link href="/nextjs/" className="sheet">Next.js</Link>}
        </nav>
      </aside>
      <button className="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Topics"}</button>
      <div className="content">
        <h1>{title}</h1>
        <p className="sub">{topics.length} topics. Search, jump, copy.</p>
        {shown.length === 0 && <p>No match. Try a shorter word.</p>}
        {parts.map((p) => (
          <div key={p}>
            <h2 className="part">{p}</h2>
            {shown.filter((t) => t.part === p).map((t) => (
              <section key={t.id} id={t.id}>
                <h2><span>{number(t)}</span>{t.title}</h2>
                <Blocks blocks={t.blocks} copied={copied} onCopy={copy} />
              </section>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
