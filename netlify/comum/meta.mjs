// A chave vem da variável INSTAGRAM_TOKEN do Netlify e nunca do repositório, que é público.
// A Meta tem dois tipos de chave e o site aceita os dois:
//   EAA…  "Unified login", o das aplicações novas: não expira, usa graph.facebook.com
//   IG…   "Instagram login", o antigo: dura 60 dias e renova-se, usa graph.instagram.com
import { createHash } from "node:crypto";
import { getStore } from "@netlify/blobs";

const CONTA = "bambooloungeperoba";
const cofre = () => getStore({ name: "instagram", consistency: "strong" });
const marca = chave => createHash("sha256").update(chave).digest("hex");
export const renovavel = token => !token.startsWith("EAA");

// A chave renovada fica no Netlify Blobs com a marca da original:
// se alguém puser uma chave nova no Netlify, é essa que passa a valer.
export async function lerToken() {
  const original = process.env.INSTAGRAM_TOKEN?.trim();
  if (!original || !renovavel(original)) return original || null;
  try {
    const guardado = await cofre().get("token", { type: "json" });
    if (guardado?.token && guardado.origem === marca(original)) return guardado.token;
  } catch (e) {
    console.warn("Instagram: não deu para ler a chave renovada, uso a original.", e.name);
  }
  return original;
}

// Os erros mostram só o que a Meta respondeu, nunca o endereço pedido, que leva a chave.
async function pedir(url, parametros) {
  const r = await fetch(`${url}?${new URLSearchParams(parametros)}`, { signal: AbortSignal.timeout(8000) });
  const dados = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`a Meta respondeu ${r.status}: ${dados.error?.message ?? "sem detalhe"}`);
  return dados;
}

export async function publicacoes(token) {
  let conta = "https://graph.instagram.com/me";
  if (!renovavel(token)) {
    const api = "https://graph.facebook.com/v26.0";
    const { data = [] } = await pedir(`${api}/me/assigned_instagram_accounts`, { fields: "id,username", access_token: token });
    const nossa = data.find(c => c.username === CONTA) ?? (data.length === 1 ? data[0] : null);
    if (!nossa) throw new Error(`a chave não dá acesso à conta ${CONTA}`);
    conta = `${api}/${nossa.id}`;
  }
  const { data = [] } = await pedir(`${conta}/media`, {
    fields: "id,media_type,media_url,thumbnail_url,permalink,caption", limit: "15", access_token: token,
  });
  return data;
}

export async function renovar(token) {
  const { access_token, expires_in } = await pedir("https://graph.instagram.com/refresh_access_token", {
    grant_type: "ig_refresh_token", access_token: token,
  });
  if (!access_token) throw new Error("a resposta não trouxe chave");
  await cofre().setJSON("token", { token: access_token, origem: marca(process.env.INSTAGRAM_TOKEN.trim()) });
  return Math.round(expires_in / 86400);
}
