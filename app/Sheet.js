"use client";
import { useEffect, useState } from "react";
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function Sheet({ title, cards }) {
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(slug(cards[0].title));
  const shown = cards.filter((c) => (c.title + c.note + c.code).toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onScroll = () => {
      const all = [...document.querySelectorAll("section")];
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const current = atEnd ? all.at(-1) : all.filter((s) => s.getBoundingClientRect().top < 140).at(-1) || all[0];
      if (current) setActive(current.id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [q]);

  function copy(c) {
    navigator.clipboard?.writeText(c.code).then(() => {
      setCopied(c.title);
      setTimeout(() => setCopied(""), 1500);
    });
  }

  return (
    <div className="layout">
      <aside className={open ? "side open" : "side"}>
        <input aria-label="Search" placeholder="Search this sheet" value={q} onChange={(e) => setQ(e.target.value)} />
        <nav aria-label="Topics">
          {shown.map((c) => (
            <a key={c.title} href={"#" + slug(c.title)} className={active === slug(c.title) ? "on" : ""} onClick={() => setOpen(false)}>{c.title}</a>
          ))}
        </nav>
      </aside>
      <button className="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Topics"}</button>
      <div className="content">
        <div className="hero"><h1>{title}</h1><p>{cards.length} topics. Search, jump, copy.</p></div>
        {shown.length === 0 && <p>No match. Try a shorter word.</p>}
        {shown.map((c) => (
          <section key={c.title} id={slug(c.title)}>
            <div className="head">
              <h2>{c.title}</h2>
              <button onClick={() => copy(c)}>{copied === c.title ? "Copied" : "Copy code"}</button>
            </div>
            <p>{c.note}</p>
            <pre><code>{c.code}</code></pre>
          </section>
        ))}
      </div>
    </div>
  );
}
