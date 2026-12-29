// DADOS DE CONTATO: preencha aqui. O que ficar vazio aparece como "Em breve".
const CONTATO = {
  endereco: "Rodovia AL-101, 1510, Praia de Peroba, Maragogi, AL, 57955-000",
  mapa: "https://www.google.com/maps/search/?api=1&query=-8.9266869,-35.1615655",
  rota: "https://www.google.com/maps/dir/?api=1&destination=-8.9266869,-35.1615655",
  horario: "Todos os dias, das 8h às 17h",
  whatsapp: "5582991347704",          // só números, com DDI e DDD
  instagram: "bambooloungeperoba"
};
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const suave = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  // idioma: o que a pessoa escolheu; senão, o primeiro do sistema dela que o site tem; senão, português
  const LINGUAS = { pt: "pt-BR", en: "en", es: "es" };
  const guarda = v => { try { if (v) localStorage.setItem("idioma", v); return localStorage.getItem("idioma"); } catch { return null; } };
  const doSistema = () => (navigator.languages?.length ? navigator.languages : [navigator.language || ""]).map(l => l.slice(0, 2).toLowerCase()).find(l => LINGUAS[l]);
  let lingua = [new URLSearchParams(location.search).get("lang"), guarda(), doSistema()].find(l => LINGUAS[l]) || "pt";
  const t = s => (lingua !== "pt" && TRADUCOES[s]?.[lingua]) || s;

  // contato
  const link = (el, href, texto) => { const a = document.createElement("a"); a.href = href; a.textContent = texto; a.target = "_blank"; a.rel = "noopener"; el.replaceChildren(a); };
  $("#c-endereco").textContent = CONTATO.endereco || "Maragogi, Alagoas";
  if (CONTATO.mapa) link($("#c-mapa"), CONTATO.mapa, "Ver no mapa");
  $("#c-horario").textContent = CONTATO.horario || "Horário em breve";
  if (CONTATO.whatsapp) {
    const n = CONTATO.whatsapp.replace(/\D/g, "");
    link($("#c-whatsapp"), "https://wa.me/" + n, "+" + n.replace(/^(\d\d)(\d\d)(\d+)(\d{4})$/, "$1 $2 $3-$4"));
  } else $("#c-whatsapp").textContent = "WhatsApp em breve";
  const insta = "https://www.instagram.com/" + CONTATO.instagram + "/";
  link($("#c-instagram"), insta, "@" + CONTATO.instagram);
  $$("[data-insta]").forEach(a => { a.href = insta; a.target = "_blank"; a.rel = "noopener"; });
  $(".arroba").textContent = "@" + CONTATO.instagram;

  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const limite = (v, a, b) => Math.min(b, Math.max(a, v));

  // mapa
  $("#m-endereco").textContent = CONTATO.endereco;
  $("#m-horario").textContent = CONTATO.horario;
  $("#m-rota").href = CONTATO.rota || CONTATO.mapa;

  // menu do celular
  const topo = $("#topo"), abrir = $("#abrir");
  const alterna = v => { topo.classList.toggle("aberto", v); abrir.setAttribute("aria-expanded", v); abrir.setAttribute("aria-label", t(v ? "Fechar menu" : "Abrir menu")); document.body.style.overflow = v ? "hidden" : ""; $("main").inert = $("footer").inert = v; };
  $("#n-horario").textContent = CONTATO.horario;
  $("#n-rota").href = CONTATO.rota || CONTATO.mapa;
  if (CONTATO.whatsapp) $("#n-whatsapp").href = "https://wa.me/" + CONTATO.whatsapp; else $("#n-whatsapp").hidden = true;
  abrir.onclick = () => alterna(!topo.classList.contains("aberto"));
  $("#nav").onclick = e => { if (e.target.closest("a")) alterna(false); };
  addEventListener("keydown", e => { if (e.key === "Escape") alterna(false); });
  matchMedia("(min-width: 961px)").onchange = () => alterna(false);

  // fotos do hero
  const slides = $$("#slides img"), barras = $$("#ritmo button");
  let atual = 0;
  const mostra = n => {
    slides.forEach((s, i) => { s.classList.toggle("sai", i === atual && i !== n); s.classList.toggle("on", i === n); });
    barras.forEach((b, i) => { b.classList.toggle("on", i === n); b.setAttribute("aria-current", i === n); });
    atual = n;
  };
  barras.forEach((b, i) => {
    b.onclick = () => mostra(i);
    b.addEventListener("animationend", e => { if (e.animationName === "linha") mostra((atual + 1) % slides.length); });
  });
  mostra(0);

  // frase que acende palavra a palavra
  const frase = $("#manifesto");
  const fraseBase = frase.textContent;
  let palavras = [];
  const escreveFrase = () => { frase.innerHTML = t(fraseBase).split(" ").map(p => `<span>${p}</span>`).join(" "); palavras = [...frase.children]; };
  escreveFrase();

  // entradas ao rolar
  const olho = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("viu"); olho.unobserve(e.target); } }), { threshold: .12 });
  $$(".sobe").forEach(e => olho.observe(e));
  new IntersectionObserver(([e]) => e.target.classList.toggle("vendo", e.isIntersecting), { threshold: .3 }).observe($(".tela"));
  const quadros = $$(".quadro");

  // movimento ligado à rolagem
  const mar = $("#mar"), marFoto = mar.querySelector("img"), marTexto = mar.querySelector("h2");
  let pedido = 0, yAntes = scrollY;
  function rolou() {
    pedido = 0;
    const y = scrollY, h = innerHeight;
    topo.classList.toggle("cheio", y > h * .82);
    // no celular a barra sai ao descer e volta ao subir
    if (Math.abs(y - yAntes) > 6) { topo.classList.toggle("some", y > yAntes && y > h * .82); yAntes = y; }
    if (calmo) return;
    if (y < h) $("#slides").style.transform = `translateY(${y * .28}px)`;
    const f = frase.getBoundingClientRect(), lidas = limite((h * .88 - f.top) / (f.height + h * .18), 0, 1) * palavras.length;
    palavras.forEach((p, i) => p.classList.toggle("lido", i < lidas));
    for (const q of quadros) {
      const r = q.getBoundingClientRect();
      if (r.top < h * .88) q.classList.add("viu");
      if (r.bottom > -100 && r.top < h + 100) q.style.setProperty("--py", (limite((r.top + r.height / 2 - h / 2) / h, -1, 1) * -7).toFixed(2) + "%");
    }
    const m = mar.getBoundingClientRect();
    if (m.top < h && m.bottom > 0) {
      const p = limite((h * .45 - m.top) / (m.height - h * .75), 0, 1), s = 1 - (1 - p) ** 3;
      marFoto.style.clipPath = `inset(${(1 - s) * 16}% ${(1 - s) * 30}%)`;
      marFoto.style.transform = `scale(${1.18 - s * .18})`;
      marTexto.style.opacity = limite((p - .45) / .3, 0, 1);
      marTexto.style.transform = `translateY(${(1 - limite((p - .45) / .4, 0, 1)) * 40}px)`;
    }
  }
  const pede = () => { pedido ||= requestAnimationFrame(rolou); };
  addEventListener("scroll", pede, { passive: true });
  addEventListener("resize", pede);
  rolou();

  // cardápio
  const lista = $("#lista"), caps = $("#caps"), busca = $("#busca"), capfoto = $("#capfoto");
  const limpa = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const reais = n => "R$ " + (lingua === "en" ? n.toFixed(2) : n.toFixed(2).replace(".", ","));
  const todos = [...CARDAPIO.comer, ...CARDAPIO.beber];
  let cap = 0;
  caps.innerHTML = CAPITULOS.map((c, i) => `<button data-i="${i}">${c.nome}</button>`).join("");

  // a busca aceita o nome no idioma do site e em português
  const acha = (s, q) => limpa(s + " " + t(s)).includes(q);
  const comidas = new Set(CARDAPIO.comer);
  // nos pratos traduzidos fica também o nome em português, para fazer o pedido
  const original = (a, g) => t(a) !== a && comidas.has(g) ? `<i lang="pt-BR">${a}</i>` : "";
  function desenha() {
    const q = limpa(busca.value.trim()), c = CAPITULOS[cap];
    const gs = q
      ? todos.map(g => ({ ...g, de: g, itens: acha(g.nome, q) ? g.itens : g.itens.filter(i => acha(i[0], q) || acha(i[2] || "", q)) })).filter(g => g.itens.length)
      : c.grupos.map(id => todos.find(g => g.id === id));
    let n = 0;
    const vez = () => `style="--i:${Math.min(n++, 22)}"`;
    lista.innerHTML = gs.map(g => `<div class="grupo"><h3 ${vez()}>${t(g.nome)}${g.nota ? `<small>${t(g.nota)}</small>` : ""}</h3>
      <ul${g.itens.some(i => i[2]) ? "" : ` class="curta"`}>${g.itens.map(([a, p, d]) => `<li ${vez()}><b>${t(a)}${original(a, g.de || g)}</b><span>${reais(p)}</span>${d ? `<p>${t(d)}</p>` : ""}</li>`).join("")}</ul></div>`).join("")
      || `<p>${t("Nada encontrado. Tente outro nome, como “camarão” ou “suco”.")}</p>`;
    caps.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", !q && i === cap));
    const src = `img/${c.foto}.webp`, antes = capfoto.lastElementChild;
    if (antes?.getAttribute("src") !== src) {
      const img = new Image(); img.src = src;
      if (antes) antes.alt = "";
      capfoto.append(img);
      while (capfoto.children.length > 2) capfoto.firstElementChild.remove();
    }
    capfoto.lastElementChild.alt = t(c.alt);
  }
  const abre = i => { cap = i; busca.value = ""; desenha(); const b = caps.children[i]; caps.scrollTo({ left: b.offsetLeft - 40, behavior: suave }); };
  caps.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    abre(+b.dataset.i);
    if (caps.getBoundingClientRect().top < 0) caps.scrollIntoView({ behavior: suave });
  };
  busca.oninput = desenha;
  $$("[data-cap]").forEach(b => b.onclick = () => { abre(+b.dataset.cap); $("#cardapio").scrollIntoView({ behavior: suave }); });
  desenha();

  // troca de idioma: guarda o português de cada texto e escreve por cima
  const base = new Map(), fora = "script, style, #lista, #capfoto, #manifesto, #abrir, #lingua button";
  function traduz() {
    const nos = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (nos.nextNode()) {
      const n = nos.currentNode;
      if (n.data.trim() && !base.has(n) && !n.parentElement.closest(fora)) base.set(n, n.data);
    }
    base.forEach((pt, n) => { const s = pt.trim(); n.data = pt.replace(s, () => t(s)); });
    $$("[alt], [aria-label]").concat($('meta[name="description"]')).forEach(e => {
      if (e.closest(fora)) return;
      for (const a of ["alt", "aria-label", "content"]) if (e.getAttribute(a)) { e["pt-" + a] ??= e.getAttribute(a); e.setAttribute(a, t(e["pt-" + a])); }
    });
    document.documentElement.lang = LINGUAS[lingua];
    abrir.setAttribute("aria-label", t(topo.classList.contains("aberto") ? "Fechar menu" : "Abrir menu"));
    $$("#lingua button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lingua));
  }
  $("#lingua").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    lingua = guarda(b.dataset.l) || b.dataset.l;
    traduz(); escreveFrase(); desenha(); rolou();
  };
  traduz();

  // últimas publicações do Instagram: cada foto só troca depois de carregada; se algo falhar ficam as do site
  async function publicacoes() {
    const r = await fetch("/api/instagram");
    const { posts } = r.ok ? await r.json() : {};
    const quadros = $$(".grade .quadro");
    // com menos de cinco ficaria uma mistura de fotos da casa e do Instagram
    if (!Array.isArray(posts) || posts.length < quadros.length) return;
    quadros.forEach((a, i) => {
      const p = posts[i], nova = new Image();
      nova.onload = () => {
        const img = a.querySelector("img");
        img["pt-alt"] = p.alt || "Publicação do Bamboo Lounge no Instagram";
        img.alt = t(img["pt-alt"]); img.src = p.img; a.href = p.link;
      };
      nova.src = p.img;
    });
  }
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { o.disconnect(); publicacoes().catch(() => {}); }
  }, { rootMargin: "1200px" }).observe($(".grade"));

  // carrossel do bar: quatro cópias da fila, para a volta não ter começo nem fim
  const trilho = $("#trilho"), originais = [...trilho.children];
  for (let n = 0; n < 3; n++) originais.forEach(o => { const c = o.cloneNode(); c.alt = ""; c.setAttribute("aria-hidden", "true"); trilho.append(c); });
  const passo = () => trilho.children[1].offsetLeft - trilho.children[0].offsetLeft;
  const volta = () => trilho.children[originais.length].offsetLeft - trilho.children[0].offsetLeft;
  let sobre = false, espera = 0, pos = 0, antes = 0, visivel = false;
  const poe = x => { trilho.scrollLeft = pos = x; };
  const centra = () => { const v = volta(); poe(v + (trilho.scrollLeft % v)); };
  const segura = ms => { espera = performance.now() + ms; };
  const rola = d => { centra(); segura(1600); trilho.scrollBy({ left: d * passo(), behavior: suave }); };
  function anda(t) {
    const dt = Math.min(t - antes, 50); antes = t;
    if (!visivel) return;
    if (!calmo && !sobre && t > espera) {
      if (Math.abs(trilho.scrollLeft - pos) > 2) pos = trilho.scrollLeft;
      const v = volta();
      pos += dt * .032;
      poe(pos >= 2 * v ? pos - v : pos);
    }
    requestAnimationFrame(anda);
  }
  new IntersectionObserver(([e]) => { const era = visivel; visivel = e.isIntersecting; if (visivel && !era) requestAnimationFrame(t => { antes = t; anda(t); }); }).observe(trilho);
  // quem arrasta até uma ponta passa para a cópia seguinte sem notar
  trilho.addEventListener("scroll", () => {
    const x = trilho.scrollLeft, v = volta();
    if (x < 2) poe(x + v); else if (x > trilho.scrollWidth - trilho.clientWidth - 2) poe(x - v);
  }, { passive: true });
  trilho.onpointerenter = e => { if (e.pointerType === "mouse") sobre = true; };
  trilho.onpointerleave = () => { sobre = false; };
  trilho.ontouchstart = trilho.ontouchmove = trilho.onwheel = () => segura(2500);
  $$("[data-rola]").forEach(b => b.onclick = () => rola(+b.dataset.rola));
  trilho.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); rola(d); } };
  centra();
}
