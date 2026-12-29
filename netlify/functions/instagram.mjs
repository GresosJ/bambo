// GET /api/instagram: as últimas 5 publicações, sem a chave.
// Sem chave ou com erro devolve uma lista vazia, e o site fica com as fotos que já tem.
import { lerToken, publicacoes } from "../comum/meta.mjs";

const responde = (posts, cache) => Response.json({ posts }, {
  headers: { "Cache-Control": "public, max-age=300", "Netlify-CDN-Cache-Control": cache },
});

// primeira linha da legenda, para quem usa leitor de ecrã
function resumo(legenda) {
  const letras = [...((legenda ?? "").split("\n").map(l => l.trim()).find(Boolean) ?? "")];
  return letras.length > 120 ? letras.slice(0, 119).join("") + "…" : letras.join("");
}

export default async () => {
  try {
    const token = await lerToken();
    if (!token) return responde([], "public, max-age=60");
    const posts = (await publicacoes(token))
      .map(p => ({ link: p.permalink, img: p.media_type === "VIDEO" ? p.thumbnail_url : p.media_url, alt: resumo(p.caption) }))
      .filter(p => p.img?.startsWith("https://") && p.link?.startsWith("https://www.instagram.com/"))
      .slice(0, 5)
      .map(p => ({ ...p, img: `/.netlify/images?url=${encodeURIComponent(p.img)}&w=900` }));
    return responde(posts, "public, durable, max-age=1800, stale-while-revalidate=86400");
  } catch (e) {
    console.error("Instagram:", e.message);
    return responde([], "public, max-age=300");
  }
};

export const config = { path: "/api/instagram" };
