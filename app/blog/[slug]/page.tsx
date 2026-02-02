
import LikeButton from "@/components/LikeButton";

type Props = { params: Promise<{ slug: string }> };

const content: Record<string, { title: string; body: string; date: string }> = {
  "hola-mundo": {
    title: "Hola mundo",
    body: "Este es mi primer post en Next.js.",
    date: "2026-01-30",
  },
  "aprendiendo-next": {
    title: "Aprendiendo Next.js",
    body: "Ya entiendo rutas, layouts y CSS global.",
    date: "2026-01-31",
  },
};

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const post = content[decodedSlug];

  if (!post) {
    return (
      <>
        <h1>Post no encontrado</h1>
        <p>Slug recibido: <code>{decodedSlug}</code></p>
        <p><a href="/blog">← Volver al blog</a></p>
      </>
    );
  }

  return (
    <>
      <h1>{post.title}</h1>
      <small className="post-meta">{post.date}</small>
      <LikeButton slug={decodedSlug} />
      <p>{post.body}</p>
      <p><a href="/blog">← Volver al blog</a></p>
    </>
  );
}
