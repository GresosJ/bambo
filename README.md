# Bamboo Lounge

Site do restaurante Bamboo Lounge, na Praia de Peroba, em Maragogi, Alagoas.
É HTML, CSS e JavaScript simples, sem nada para instalar. Só a ligação ao Instagram usa funções do Netlify.

## Onde mudar as coisas

| O quê | Ficheiro |
| --- | --- |
| Pratos, bebidas e preços | `menu.js` |
| Morada, horário, WhatsApp e Instagram | topo do `site.js` |
| Textos | `index.html` |
| Traduções em inglês e espanhol | `idiomas.js` |
| Cores, letras e tamanhos | `estilo.css` |
| Fotos | pasta `img` |

## Ver no computador

```
python3 -m http.server 8000
```

Depois abre http://localhost:8000.

## Publicar

O Netlify publica sozinho cada alteração que chega ao branch `main`.

Dados do mapa: © OpenStreetMap contributors, Overture Maps.

## Idiomas

O site abre em inglês ou espanhol se for esse o idioma do sistema do visitante, e em português em todos os outros casos.
A escolha feita nos botões PT, EN e ES fica guardada no navegador. Para enviar um link já num idioma, junta `?lang=en` ou `?lang=es`.
Se mudares um texto em português, muda também a linha dele no `idiomas.js`.

## Fotos do Instagram

A secção "Dias no Bamboo" mostra as últimas 5 publicações de @bambooloungeperoba, atualizadas a cada 30 minutos.
Enquanto não houver chave, ou se o Instagram falhar, ficam as fotos da pasta `img`.

A chave fica só no Netlify, na variável de ambiente `INSTAGRAM_TOKEN`. Este repositório é público: nunca a escrevas aqui.
Depois de a criar ou mudar, faz um novo deploy.
Se as fotos não aparecerem, o motivo está no Netlify, em Functions, no registo da função `instagram`.
