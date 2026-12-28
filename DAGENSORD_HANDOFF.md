# Dagens Ord — Project Handoff

## Hvad er dette?

Mål: Åbn filen i en browser og den virker.

Projektet er bygget iterativt i Claude.ai chat og er klar til videreudvikling i VS Code.

---

## Fil-struktur

```
index.html   ← hele appen (HTML + CSS + JS i én fil)
```

Ingen andre filer. Alt er inline.

> Note: Det er ikke en streng begrænsning, hvis du senere foretrækker at opdele appen i flere filer. Det er bare sådan prototypen er samlet lige nu.

---

## Design-beslutninger

**Æstetik:** Varm og organisk. Cremefarvet baggrund, runde hjørner, serif-fonte.

**Fonte (Google Fonts):**
- `Playfair Display` — ord-titler og headings (skarp, dramatisk serif)
- `EB Garamond` — brødtekst, definitioner, metadata (blød, klassisk)

**Farvepalette (CSS custom properties):**
```css
--bg:     #EDE8DF   /* varm creme baggrund */
--card:   #FAF7F2   /* kortets baggrund */
--ink:    #2D2520   /* primær tekst / knapper */
--muted:  #C0A890   /* dato, metadata */
--border: rgba(180,160,130,0.2)
--dashed: #D5C8B8   /* stiplede skillelinjer */
--def:    #6A5A4A   /* officiel definition */
/* kommentar: #B0A090 (lysere, stadig stående) */
/* citat:     #A8896A (kursiv, varm brun) */
```

---

## Casandras ord og følgere

- Casandras liste ligger online i Netlify Blobs (store `dagensord`, nøgler `casandra-da` og `casandra-en`) og hentes via `netlify/functions/words.mjs`.
- Alle kan læse listen. Kun Casandra kan rette den: hun logger ind under profil-knappen med adgangskoden fra miljøvariablen `DAGENSORD_ADMIN_PASSWORD` på Netlify.
- Første gang hun logger ind, og der ikke ligger en liste online, bliver listen fra den enhed, hun logger ind på, flyttet op.
- Feltet `by` er fornavnet på den, der har foreslået ordet. Det vises efter datoen ("22. dec, af Alexander") og udfyldes under "Foreslået af", som kun Casandra ser.
- Besøgende kan slå "Vis Casandras ord" til og fra. Deres egne ord gemmes kun i deres egen browser (`dagensord-v1` / `dagensord-en-v1`).
- Favoritter på Casandras ord gemmes lokalt pr. enhed (`dagensord-casandra-favs-*`).
- Hvis serveren ikke kan nås, og der ikke er en gemt kopi, vises de indbyggede ord (`SEED_DA` / `SEED_EN`).

## Planlagte ord

- Ord i `netlify/lib/planned-words.mjs` lægges automatisk på den danske liste fra kl. 4 dansk tid på deres dato (`netlify/lib/publish-planned.mjs`), når nogen åbner appen, eller når påmindelsen sendes kl. 12. Så kan dagens ord udgives uden login i en browser.
- Casandra har sagt ja til, at det sker uden at blive spurgt om hvert ord. Hold mindst 7 dage klar i filen. Hvert ord lægges ind én gang og kommer ikke igen, hvis Casandra sletter det i appen.
- Deploy previews lægger ikke ord ud.
- Appen henter listen igen, når den har ligget i baggrunden i over 10 minutter.

## Besøgstæller

- `netlify/functions/visit.mjs` tæller besøgende pr. dag (dansk tid) i Netlify Blobs (store `dagensord-visits`). Tallene for de seneste 7 dage vises kun på Casandras profil, når hun er logget ind.
- Ingen cookies og intet gemt på den besøgendes enhed. Besøgende kendes kun fra hinanden på en kode af IP, browsertype og en tilfældig nøgle, der skiftes hver dag. Derfor kan man ikke se, om det er den samme person på to forskellige dage.
- Casandras egne besøg tælles ikke på enheder, hvor hun er logget ind. Deploy previews og GitHub Pages tælles heller ikke.

## Daglig påmindelse, app-installation og widget

- `manifest.webmanifest`, `icons/` og `sw.js` gør appen installerbar og offline-klar. Service workeren henter altid nyeste version først.
- Påmindelse: `netlify/functions/push.mjs` gemmer abonnementer i Netlify Blobs (store `dagensord-push`). `netlify/functions/daily-push.mjs` kører kl. 10 og 11 UTC, men sender kun når klokken er 12 i København (så det er kl. 12 dansk tid hele året), og sender Casandras nyeste ord (eller et ord fra listen, der skifter dagligt).
- Nøglerne til notifikationer laver serveren selv første gang og gemmer i Netlify Blobs (`netlify/lib/vapid.mjs`). Miljøvariablerne `VAPID_PUBLIC_KEY` og `VAPID_PRIVATE_KEY` er valgfrie og bruges i stedet, hvis begge er sat. Skiftes nøglerne, skal alle slå påmindelsen til igen.
- På iPhone virker påmindelsen kun, når appen er føjet til hjemskærmen (iOS 16.4+).
- Widget: `widget/dagens-ord-widget.js` er et script til appen Scriptable. Se vejledningen øverst i filen.

## Data-model

Hvert ord gemmes som et objekt i `localStorage` under nøglen `dagensord-v1`:

```js
{
  id: 1747123456789,   // Date.now() timestamp
  word: "Lakonisk",
  date: "2. januar 2026",  // dansk formateret dato-streng
  def: "Kortfattet; ordknap.",             // officiel ordbogsdefinition
  comment: "Næsten kølig kommunikation.",  // brugerens egen kommentar
  quote: "Han svarede kun lakonisk: 'Det går.'"  // eksempel/citat
}
```

Listen gemmes som et array, **nyeste først** (index 0 = nyeste).

**Seed-data:** 35 ord er hardcodet i `SEED`-konstanten og indsættes automatisk første gang appen åbnes i en ny browser (når `localStorage` er tom).

---

## Funktionalitet — hvad er bygget

| Feature | Status |
|---|---|
| Vertikal kort-liste, nyeste øverst | ✅ |
| Klik for at folde ud (definition, kommentar, citat) | ✅ |
| Tre separate indholdslag på kortet | ✅ |
| Tilføj nyt ord (+ knap → modal nedefra) | ✅ |
| Rediger eksisterende ord (blyant-knap på udfoldet kort) | ✅ |
| Auto-kapitalisering af forbogstav | ✅ |
| Persistent storage via localStorage | ✅ |
| PWA-klar til iPhone hjemskærm | ✅ |
| iOS safe-area (notch + hjemknap) | ✅ |
| Tom-tilstand med velkomstbesked | ✅ |
| Ord-tæller i header | ✅ |
| Sortering (nyeste/alfabetisk) | ✅ |
| Swipe-slet af kort | ✅ |
| Søgning i ordlisten | ✅ |

---

## Hvad mangler (planlagt næste)

- **Delt liste** — pt. kun lokal. Fremtidig backend-integration (Supabase foreslået)
- **Ordklasse** — felt til fx "adjektiv", "substantiv" der vises i card-meta

---

## Sådan kører du det lokalt

1. Åbn `index.html` direkte i Chrome eller Safari - ingen server nødvendig
2. localStorage virker fuldt ud med `file://` protokol
3. For at teste PWA-oplevelsen: brug en lokal server, fx `npx serve .` eller VS Code Live Server

---

## Sådan gemmes den til iPhone

1. Overfør `index.html` til iPhone (AirDrop eller iCloud)
2. Åbn i **Safari** (ikke Chrome — kun Safari understøtter "Tilføj til hjemskærm")
3. Del-ikon → "Tilføj til hjemskærm"
4. Appen åbner uden browser-chrome og opfører sig som en native app

---

## Fremtidig deling med veninde

Når I skal dele listen er den naturlige næste skridt:
- Opret en gratis **Supabase**-database
- Erstat `localStorage` med Supabase-kald
- Tilføj simpel bruger-identifikation (fx et delt kodeord eller link)

Data-modellen er allerede kompatibel — det er kun storage-laget der skal udskiftes.

> Note: En delt backend er ikke et krav for selve appen. Det er en mulighed, hvis du vil gøre det nemmere at dele og synkronisere ord på tværs af enheder.

---

## Kode-noter til næste Claude

- Al logik er i én `<script>`-blok nederst i filen
- `createCard(entry)` bygger DOM for ét kort — rediger her for visuelle card-ændringer
- `renderAll()` tømmer og genrenderer hele listen fra localStorage
- `editingId` er `null` ved tilføj, og et tal ved redigering — `submitModal()` dispatcher til den rigtige funktion
- Seed-data er i `SEED`-konstanten og indsættes kun hvis `loadWords()` returnerer tom array
