import Link from "next/link";
import { load } from "./load";

const sheets = [
  { id: "django", name: "Django 6.1", about: "The Python back end." },
  { id: "nextjs", name: "Next.js 16", about: "JavaScript, React, then Next.js." },
];

export default function Home() {
  return (
    <div className="home">
      <h1>Build the back end and the front end</h1>
      <p className="sub">Read in order the first time, then use search.</p>
      <div className="picks">
        {sheets.map((s) => (
          <div key={s.id} className={`pick ${s.id}`}>
            <h2><Link href={`/${s.id}/`}>{s.name}</Link></h2>
            <p>{s.about}</p>
            <ul>{[...new Set(load(s.id).map((t) => t.part))].map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
