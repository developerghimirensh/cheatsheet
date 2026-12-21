import Link from "next/link";
export default function Home() {
  return (<>
    <div className="hero tall"><h1>Two cheatsheets, plain words</h1><p>Read top to bottom the first time, then use search.</p></div>
    <div className="picks">
      <Link href="/django/"><strong>Django 6.1</strong>The Python back end: models, views, forms, APIs and deployment.</Link>
      <Link href="/nextjs/"><strong>Next.js 16</strong>From zero, no React needed: JavaScript, React, then Next.js.</Link>
    </div>
  </>);
}
