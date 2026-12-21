import "./globals.css";
export const metadata = { title: "Django & Next.js cheatsheets" };
export default function Layout({ children }) {
  return (
    <html lang="en"><body>
      <main>{children}</main>
    </body></html>
  );
}
