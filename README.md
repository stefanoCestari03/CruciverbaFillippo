# 🎓 Il Cruciverba di Filippo

Sito statico (HTML + CSS + JS, nessun build) con:
- **Hero 3D** (Three.js da CDN): tessere che compongono "FILIPPO" con il tocco da laurea
- **Cruciverba mobile-first** con tastiera su schermo, barra definizioni, suggerimenti e progressi salvati nel browser
- **Storie**: ogni parola risolta sblocca il suo aneddoto (carte 3D da girare)
- **Quiz "Trova la falsa"**

Contenuti (parole, definizioni, storie, quiz): `js/data.js`.

## Provarlo in locale
```bash
npx serve .
```
(serve un server: aprendo `index.html` direttamente i moduli JS non si caricano)

## Pubblicare su Vercel
- **Da CLI:** `npx vercel` → poi `npx vercel --prod`
- **Da GitHub:** push del repo → su vercel.com "Add New Project" → importa il repo → Framework preset: **Other** → Deploy (nessun build command).
