# Bamboo Lounge

Site do restaurante Bamboo Lounge, na Praia de Peroba, em Maragogi, Alagoas.
É HTML, CSS e JavaScript simples, sem instalação nem build.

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
