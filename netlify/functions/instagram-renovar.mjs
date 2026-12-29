// Todas as semanas renova as chaves do tipo antigo, que duram 60 dias. As novas não expiram.
import { lerToken, renovar, renovavel } from "../comum/meta.mjs";

export default async () => {
  const token = await lerToken();
  if (!token || !renovavel(token)) return console.log("Instagram: nada a renovar.");
  try {
    console.log(`Instagram: chave renovada por ${await renovar(token)} dias.`);
  } catch (e) {
    console.error("Instagram: a chave não foi renovada.", e.message);
  }
};

export const config = { schedule: "@weekly" };
