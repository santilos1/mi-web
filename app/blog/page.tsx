import Link from "next/link";

export const metadata = {
  title: "Blog | Mi Web Personal",
};

const posts = [
  {
    slug: "hola-mundo",
    title: "Hola mundo",
    excerpt: "Mi primer post usando Next.js",
    date: "2026-01-30",
  },
  {
    slug: "aprendiendo-next",
    title: "Aprendiendo Next.js",
    excerpt: "Qué he aprendido hasta ahora",
    date: "2026-01-31",
  },
];

export default function Blog() {
  return (
    <>
      <h1>Blog</h1>
      <p>Entradas de ejemplo para aprender rutas y páginas.</p>

      <ul className="card-list">
        {posts.map((post) => (
          <li key={post.slug} className="card">
            <p className="card-meta">{post.date}</p>
            <h2 className="card-title">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="card-excerpt">{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
