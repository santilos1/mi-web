"use client";

import { useEffect, useMemo, useState } from "react";

type Props = { slug: string };

function readLikes(key: string) {
  if (typeof window === "undefined") return 0;
  try {
    const saved = localStorage.getItem(key);
    return saved ? Number(saved) || 0 : 0;
  } catch {
    return 0;
  }
}

export default function LikeButton({ slug }: Props) {
  const storageKey = useMemo(() => `likes:${slug}`, [slug]);

  // ✅ Lee localStorage en el primer render del cliente (no empieza en 0 “a ciegas”)
  const [likes, setLikes] = useState<number>(() => readLikes(storageKey));

  // ✅ Si cambias de post (slug), carga el valor correcto
  useEffect(() => {
    setLikes(readLikes(storageKey));
  }, [storageKey]);

  // ✅ Persistir
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, String(likes));
    } catch {
      // ignore
    }
  }, [likes, storageKey]);

  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center", margin: "12px 0 18px" }}>
      <button
        type="button"
        onClick={() => setLikes((v) => v + 1)}
        style={{
          border: "1px solid #e5e5e5",
          borderRadius: 10,
          padding: "8px 12px",
          cursor: "pointer",
          background: "#fff",
        }}
      >
        👍 Like
      </button>

      <span style={{ color: "#555", fontSize: 14 }}>
        Likes: <strong>{likes}</strong>
      </span>

      {likes > 0 && (
        <button
          type="button"
          onClick={() => setLikes(0)}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            color: "#555",
            textDecoration: "underline",
            fontSize: 14,
          }}
        >
          reset
        </button>
      )}
    </div>
  );
}
