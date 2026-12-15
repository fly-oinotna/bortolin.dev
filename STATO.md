# bortolin.dev — stato del lavoro

Decisioni, avanzamento e prossimi passi (per Antonio). Il sito è in `astro/`, deploy Netlify da `main`.

## Note di lavoro
- **Node**: Astro richiede Node ≥ 22.23.4. Il Node di Herd (22.22.1) non basta: aggiornarlo, oppure lanciare con
  `npx -y -p node@22 node ./node_modules/astro/bin/astro.mjs dev` (o `build`).
- I salvataggi del pannello vanno sul ramo `contenuti`; il sito si pubblica da `main` ("Pubblica sul sito").
  Le modifiche fatte a mano si committano su `main`.
- **Immagini social**: sempre con il logo vero (`src/assets/images/schema/logo.png`; versione con "bortolin" in bianco
  per lo sfondo nero in `src/assets/og/logo-white.png`), mai ricostruito con il testo. Le automatiche (`src/lib/og.ts`)
  usano lo stesso file.

## 2026-12-15 — caso studio Insegna, immagini social, link in bio
- **Caso studio Insegna** (`/casi-studio/insegna/`, IT/EN/ES/DE). Tono: né "mio sito" né "cliente", Insegna sempre in
  terza persona. Dice "fatto con Astro e il mio CMS" (il porting di insegna.studio va fatto davvero).
  Nuovo filtro "E-commerce" nell'archivio (`SECTORS` in `src/keystatic/servizi.ts`).
  Ordine dei casi studio (archivio, "Altri casi studio", pagina Siti web): Insegna, EFI, Proj.System.
- **Immagini social**: le 34 fatte a mano e il generatore automatico ora usano il logo vero.
- **Link in bio** (`/link-in-bio/`, solo italiano), pannello → Sito → Link in bio:
  - Profilo: nome utente, immagine del profilo (vuota = icona del sito), nome, bio, pulsante.
  - Post (repeater): titolo, immagine 4:5 (la stessa del post), testo alternativo (obbligatorio), didascalia,
    destinazione (pagina, articolo, caso studio o altro indirizzo). Il primo dell'elenco compare per primo.
  - SEO: noindex e fuori dalla sitemap (pagina per chi arriva da Instagram). Lighthouse 100/100/100, SEO 69 per il noindex.
  - Pagina in stile profilo Instagram: anello verde, contatore dei post, bio, schede Griglia/Elenco, modulo contatti in fondo.
  - Primo post: caso studio Insegna. Bio Instagram con il link: "Siti web e shop online veloci, belli e facili da
    gestire ⚡ / Lighthouse 100 · Prezzo fisso · Treviso / 👇 Post e casi studio, tutti qui".
- Materiale per i social del caso studio (carosello 6 slide, immagine orizzontale, testi, testi alternativi):
  `~/Downloads/bortolin-social-insegna/`.

## Prossimi passi
- A ogni nuovo post sui social: aggiungerlo nel Link in bio (in cima all'elenco) con il suo testo alternativo.
- `src/content/it/offerte/nuovo-sito-3-mesi-seo.json` ha una modifica locale non committata (non fatta in questa
  sessione): decidere se tenerla.
