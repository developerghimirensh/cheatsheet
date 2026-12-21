import Link from "next/link";
import "./globals.css";
export const metadata = { title: "Django & Next.js cheatsheets" };
export default function Layout({ children }) {
  return (
    <html lang="en"><body>
      <header><Link href="/">Cheatsheets</Link><Link href="/django/">Django</Link><Link href="/nextjs/">Next.js</Link></header>
      <main>{children}</main>
    </body></html>
  );
}
