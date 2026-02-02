import "./globals.css";
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Mi Web Personal",
  description: "Aprendiendo Next.js paso a paso",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Header />

        <main className="container main">{children}</main>

        <footer className="footer">
          <div className="container">
            © {new Date().getFullYear()} Mi Web
          </div>
        </footer>
      </body>
    </html>
  );
}
