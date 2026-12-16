# Balevik IT & Service

## Introduksjon

Nettside for Balevik IT & Service som tilbyr enkle nettsider for små bedrifter. Nettstedet er bygget med Hugo og Tailwind og publisert på Netlify, og vedlikeholdes av eieren i dette repoet.

## Hvordan ta i bruk

Du trenger Git, Node.js med npm og Hugo 0.160.1 (se `HUGO_VERSION` i `netlify.toml`). Temaet ligger som submodule i `themes/balevikit-tailwindcss-hugo-theme/`.

```bash
npm install
npm run dev
npm run build
```

`npm run dev` kjører Hugo lokalt på http://localhost:1313.

## Konfigurasjon

Nettstedets innstillinger ligger i `hugo.toml`, avhengigheter og skript i `package.json` og Netlify-innstillinger i `netlify.toml`. Innhold ligger i `content/`, maler og stil i `layouts/` og `assets/`, og statiske filer i `static/`.
