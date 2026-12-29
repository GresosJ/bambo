// Copia para dist só o que é do site, para o Netlify não publicar o resto do repositório.
import { cpSync, mkdirSync, readdirSync } from "node:fs";

mkdirSync("dist", { recursive: true });
for (const f of readdirSync(".")) if (/\.(html|css|js)$/.test(f)) cpSync(f, `dist/${f}`);
cpSync("img", "dist/img", { recursive: true });
