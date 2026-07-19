# avocatlefter.ro

Site de prezentare pentru **Cabinet de Avocat Bianca Maria Lefter** — site static modern, fără build tools sau dependențe: HTML, CSS și JavaScript pur.

## Structură

```
index.html              — pagina principală (hero, despre, domenii, proces, FAQ, contact)
confidentialitate.html  — politica de confidențialitate (GDPR)
css/style.css           — stiluri (paletă bleumarin + auriu, responsive)
js/main.js              — meniu mobil, animații la scroll, formular de contact
assets/favicon.svg      — favicon cu monograma „BL"
```

## Rulare locală

Nu necesită instalare — deschideți `index.html` în browser, sau serviți directorul:

```bash
python3 -m http.server 8000
# apoi deschideți http://localhost:8000
```

## De personalizat înainte de lansare

Site-ul folosește date de contact substituente. Căutați și înlocuiți:

| Ce | Unde | Valoare actuală (placeholder) |
|---|---|---|
| Telefon | `index.html` (secțiunea Contact) | `+40 700 000 000` |
| E-mail | `index.html`, `confidentialitate.html`, `js/main.js` | `contact@avocatlefter.ro` |
| Adresa sediului | `index.html` (secțiunea Contact) | „București, România" |
| Fotografie portret | `index.html` (secțiunea Despre) | placeholder cu monogramă — înlocuiți `.portrait-placeholder` cu `<img src="assets/portret.jpg" alt="Av. Bianca Maria Lefter">` |
| Biografie | `index.html` (secțiunea Despre) | text generic — completați cu studiile și parcursul real |

## Formularul de contact

Implicit, formularul deschide clientul de e-mail al vizitatorului cu mesajul precompletat (site-ul fiind static, fără backend).

Pentru trimitere directă fără client de e-mail, creați un formular gratuit pe [Formspree](https://formspree.io) (sau similar) și setați endpoint-ul în `js/main.js`:

```js
const FORM_ENDPOINT = "https://formspree.io/f/ID_UL_VOSTRU";
```

## Deploy automat (GitHub Actions → FTP)

La fiecare push pe `main`, workflow-ul `.github/workflows/deploy.yml` încarcă site-ul pe serverul de hosting prin FTP.

**Configurare (o singură dată).** Repository-ul fiind public, credențialele FTP nu sunt ținute în cod — boții scanează GitHub în permanență după parole, iar acestea ar da acces de scriere la server. În schimb, workflow-ul citește două *GitHub Secrets*:

1. Deschideți **Settings → Secrets and variables → Actions → New repository secret**
2. Adăugați:
   - `FTP_USERNAME` — utilizatorul FTP (ex: `cont_avocat_lefter@avocatlefter.ro`)
   - `FTP_PASSWORD` — parola FTP

Serverul FTP este setat la `ftp.avocatlefter.ro` în workflow — ajustați dacă hostingul folosește altă adresă. La fel `server-dir` (`./` implicit; unele hostinguri cer `./public_html/`).

Workflow-ul poate fi rulat și manual din tab-ul **Actions** („Run workflow").

## SEO

Site-ul include:

- meta tags complete (title/description optimizate, canonical, Open Graph, Twitter Card)
- imagine de partajare `assets/og-image.png` (1200×630)
- date structurate JSON-LD: `LegalService` (cabinet, program, arii de practică) și `FAQPage`
- `robots.txt` + `sitemap.xml` (actualizați `lastmod` la modificări majore)
- `.htaccess` cu redirect canonic HTTPS/non-www, compresie, cache și antete de securitate

După lansare: verificați proprietatea în [Google Search Console](https://search.google.com/search-console) și trimiteți sitemap-ul. Când completați datele reale de contact, actualizați-le și în blocul JSON-LD din `index.html`.

## Găzduire

Fiind complet static, site-ul poate fi găzduit oriunde: GitHub Pages, Netlify, Vercel, Cloudflare Pages sau orice hosting clasic (upload prin FTP). Nu necesită niciun pas de build.
