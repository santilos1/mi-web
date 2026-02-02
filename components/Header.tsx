import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <nav className="container nav">
        <Link href="/">Inicio</Link>
        <Link href="/about">About</Link>
        <Link href="/blog">Blog</Link>
      </nav>
    </header>
  );
}


