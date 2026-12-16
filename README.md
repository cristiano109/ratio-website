# RATIO — Sistema Decisionale Executive

## 📋 Panoramica

RATIO è una piattaforma di Decision Intelligence premium per la selezione executive e i critical appointments nello sport professionistico. Il design è stato concepito come un sistema analitico interno riservato — dark, tecnico, stratificato — con l'estetica di una piattaforma ad alto livello utilizzata da analisti e top executive.

**URL Produzione**: https://ratioapp.co  
**Repo**: Static HTML/CSS/JS — deploy via GitHub → Cloudflare Workers

---

## 🗺️ Sitemap Completa (34 URL — 17 IT + 17 EN) — aggiornato 2026-12-16

| Pagina | IT | EN |
|--------|----|----|
| Homepage | `index.html` | `en_index.html` |
| Insights listing (compattato) | `insights.html` | `en_insights.html` |
| Chi è / About | `cristiano-ludovisi.html` | `en_cristiano-ludovisi.html` |
| Volume I (Insight 1–10) | `libro-vol1.html` | `en_libro-vol1.html` |
| **Volume II (Insight 11–20)** | **`libro-vol2.html`** | **`en_libro-vol2.html`** |
| **Professional Sport** | **`sport.html`** | **`en_sport.html`** |
| Insight 1–28 | `insight-1.html` … `insight-28.html` | `en_insight-1.html` … `en_insight-28.html` |

> Nota: a partire da novembre 2026, `insights.html`/`en_insights.html` mostrano solo le card Volume I, Volume II e gli insight 21–23 (i futuri nuovi insight si aggiungono qui); gli Insight 1–20 restano pubblicati ai loro URL individuali (richiamati dai capitoli dei volumi) ma non più come card nella griglia.

---

## ✅ Fasi Completate

### Fase 9 — Insight #28 (COMPLETO — in attesa di deploy, 2026-12-16)
- `insight-28.html` + `en_insight-28.html` — "Conoscere un rischio non significa aver deciso che cosa farne." / "Knowing a risk does not mean having decided what to do about it."
- Nuovo concetto: il divario di risposta decisionale (un rischio può essere conosciuto, comunicato e compreso senza che l'organizzazione abbia deciso esplicitamente cosa farne)
- Nuovo framework: la Catena RATIO della Risposta Decisionale (6 passaggi: Segnale, Rilevanza, Alternative, Autorità, Impegno, Verifica) e le 5 Risposte al Rischio (Accettare, Ridurre, Trasferire/Condividere, Evitare, Approfondire)
- Distinzione rischio accettato vs. rischio tollerato, concetto di rischio residuo, scenario executive (dipendenza da fornitore strategico), ruolo dell'IA nell'identificazione del rischio vs. responsabilità decisionale, applicazione alla selezione executive, framework di verifica a 7 domande, "Principio RATIO #28" di chiusura
- `.cover-28` aggiunto a `insights.css` (gradiente radiale oro/rosso/verde/blu coerente con la palette inline della pagina)
- Card "ARTICLE 28" aggiunta in `insights.html` + `en_insights.html` (dopo l'Insight #27, nella griglia degli insight più recenti)
- sitemap.xml aggiornato con le 2 nuove URL (`insight-28.html`, `en_insight-28.html`), lastmod 2026-12-16
- Collegamenti interni a Insight #27, #23, #20, #17, #16
- Contenuto italiano mantenuto integralmente fedele al testo fornito; versione inglese tradotta fedelmente per il sito bilingue
- Verifica visiva (screenshot) eseguita su `insight-28.html`, `en_insight-28.html`, `insights.html`, `en_insights.html`: titoli, diagramma di copertina, nav e card tutti renderizzati correttamente
- Nessun articolo preesistente è stato modificato

### Fase 8 — Founder Editions Carousel in Homepage (DEPLOYATO — live su ratioapp.co, 2026-12-10)
- Nuovo carosello premium black & gold "Founder Editions" inserito nella prima schermata di `index.html` + `en_index.html`, subito sotto il blocco hero esistente (headline, CTA, dashboard panel tutti preservati invariati)
- 2 slide: **THE RATIO MINDSET — Founder Edition (EN)** e **IL PENSIERO RATIO — Founder Edition (IT)**, con copertine ufficiali, frecce di navigazione, indicatori a pallino, auto-rotazione lenta (7s) con pausa su hover/focus/touch e rispetto di `prefers-reduced-motion`
- Bottone di download EPUB gratuito, prominente, per ciascun libro — nessuna registrazione richiesta, funziona ovunque incluso UAE (file serviti come asset statici dello stesso dominio, nessuna dipendenza da Apple Books)
- File nuovi (serviti dalla ROOT del repo, stessa cartella di `index.html`, per coerenza con gli altri asset del sito come `style-v3.css`/`main.js`/`ratio-logo.png`): `founder-editions-carousel.css`, `founder-editions-carousel.js`
- Immagini nuove: `the-ratio-mindset-cover-en.png`, `il-pensiero-ratio-cover-it.png` (copertine ufficiali fornite dal Founder)
- EPUB nuovi: `THE-RATIO-MINDSET-Founder-Edition.epub`, `IL-PENSIERO-RATIO-Founder-Edition.epub`
- Copie di backup degli stessi 6 file mantenute anche in `css/`, `js/`, `images/`, `downloads/` nel progetto (non referenziate da nessun HTML — solo archivio interno)
- Zero perdita di contenuto, zero modifiche SEO/URL, zero perdita di funzionalità esistente — verificato live con controlli HTTP diretti su ratioapp.co (tutti i 6 file + pagine 200 OK, EPUB serviti come `application/epub+zip`) e conferma visiva dell'utente dopo hard refresh

### Fase 1 — Volume I Digital Book (DEPLOYATO)
- `libro-vol1.html` + `en_libro-vol1.html` — libro digitale 10 capitoli
- VOLUMI link aggiunto a tutte le navbar
- Volume I banner su insight 1–10 (IT + EN)
- Cards insight listing aggiornate
- sitemap.xml aggiornato

### Fase 2 — Insight #11 (DEPLOYATO)
- `insight-11.html` + `en_insight-11.html` — "Più dati = decisioni migliori?"
- `.cover-11` aggiunto a `insights.css`
- Cards in `insights.html` + `en_insights.html`
- Backlink bidirezionale insight-10 ↔ insight-11
- sitemap.xml aggiornato (28 URL, 2026-08-18)

### Fase 3 — Professional Sport Vertical (COMPLETO — in attesa di deploy)
- `sport.html` — pagina Italian Professional Sport, 10 sezioni
- `en_sport.html` — pagina English Professional Sport, 10 sezioni
- Sezione "RATIO · PROFESSIONAL SPORT" aggiunta a `index.html` e `en_index.html`
- sitemap.xml aggiornato (30 URL, 2026-08-19)

### Fase 7 — Insight #27 (COMPLETO — in attesa di deploy, 2026-12-09)
- `insight-27.html` + `en_insight-27.html` — "Il rischio non è soltanto ciò che il Board non sa. È ciò che l'organizzazione sa e non gli arriva." / "Risk is not only what the Board does not know. It is what the organisation knows and that does not reach it."
- Nuovo concetto: il divario di visibilità decisionale
- Nuovo framework: la Catena RATIO di Integrità dell'Informazione (5 condizioni: Origine, Significato, Rilevanza, Trasmissione, Valutazione) e la Verifica RATIO di Visibilità Decisionale (7 domande: Origine, Integrità, Completezza Decisionale, Rilevanza, Tempestività, Responsabilità, Giudizio)
- `.cover-27` aggiunto a `insights.css`
- Card "ARTICLE 27" aggiunta in `insights.html` + `en_insights.html` (dopo l'Insight #26, nella griglia degli insight più recenti)
- sitemap.xml aggiornato con le 2 nuove URL (`insight-27.html`, `en_insight-27.html`), lastmod 2026-12-09
- Collegamenti interni a Insight #11, #25, #17, #16
- Nessun articolo preesistente è stato modificato

### Fase 6 — Insight #26 (COMPLETO — in attesa di deploy, 2026-12-02)
- `insight-26.html` + `en_insight-26.html` — "Una decisione può raggiungere il suo obiettivo e creare un rischio che non avevamo previsto." / "A decision can achieve its goal and create a risk we had not foreseen."
- Nuovi framework: la Catena RATIO delle Conseguenze (5 passaggi: Decisione, Effetto Diretto, Reazioni, Conseguenze Indirette, Nuovo Contesto) e la Mappa RATIO delle Conseguenze Indirette (5 dimensioni: Obiettivo, Soggetti Coinvolti, Effetti Collaterali, Interdipendenze, Conseguenze Future)
- `.cover-26` aggiunto a `insights.css`
- Card "ARTICLE 26" aggiunta in `insights.html` + `en_insights.html` (dopo l'Insight #25, nella griglia degli insight più recenti)
- sitemap.xml aggiornato con le 2 nuove URL (`insight-26.html`, `en_insight-26.html`), lastmod 2026-12-02
- Collegamenti interni a Insight #25, #21, #16
- Nessun articolo preesistente è stato modificato

### Fase 5 — Insight #25 (COMPLETO — in attesa di deploy, 2026-11-25)
- `insight-25.html` + `en_insight-25.html` — "Quando gli incentivi premiano una scelta, ma l'organizzazione ne paga il prezzo." / "When incentives reward a choice, but the organisation pays the price."
- Nuovo framework: la Mappa RATIO degli Incentivi Decisionali (5 dimensioni: Obiettivo, Incentivo, Esposizione, Orizzonte Temporale, Allineamento)
- `.cover-25` aggiunto a `insights.css`
- Card "ARTICLE 25" aggiunta in `insights.html` + `en_insights.html` (dopo l'Insight #23, nella griglia degli insight più recenti)
- sitemap.xml aggiornato con le 2 nuove URL (`insight-25.html`, `en_insight-25.html`), lastmod 2026-11-25
- Nota: la numerazione salta da #23 a #25 su esplicita richiesta; #24 non è stato pubblicato
- Nessun articolo preesistente è stato modificato

### Fase 4 — Volume II Digital Book + Compattazione Insights (COMPLETO — in attesa di deploy, 2026-11-11)
- `libro-vol2.html` + `en_libro-vol2.html` — libro digitale "Decision Intelligence — Volume II" (10 capitoli, Insight 11–20, periodo "Agosto – Ottobre 2026"), stessa struttura/CSS del Volume I, con `.vol-prev-banner` di rimando a Volume I
- Banner "Volume II" aggiunto in fondo a `insight-11.html` … `insight-20.html` (IT) e `en_insight-11.html` … `en_insight-20.html` (EN) — 20 file, analogo al banner Volume I già presente su insight 1–10
- `insights.html` + `en_insights.html` **compattati**: rimossi i 20 card individuali degli Insight 1–20 (incluso il Featured Article #1), sostituiti da 2 card "Volume" (Volume I e Volume II) + nota metodologica; la griglia ora mostra solo gli Insight 21, 22, 23 (e i futuri)
- `libro-vol1.html` + `en_libro-vol1.html` — colophon `.vol-next-banner` aggiornato: non annuncia più un Volume II "in arrivo" placeholder, ma linka al vero `libro-vol2.html` / `en_libro-vol2.html` ora pubblicato
- `sitemap.xml` aggiornato con le 2 nuove URL (`libro-vol2.html`, `en_libro-vol2.html`), hreflang IT/EN/x-default, lastmod 2026-11-11

---

## ✅ Features Implementate (Sito Principale)

### Struttura delle Sezioni (invariata rispetto al design originale)
- **Hero** — Layout split 60/40: headline massiva + pannello assessment preview
- **Contesto Operativo** — 3 data cards con metriche critiche
- **Architettura del Sistema** — 3 moduli analitici con features e metriche
- **Processo Operativo** — Timeline a 4 step con output evidenziato
- **Output Decisionale** — Report mockup classificato + copy + CTA
- **CTA Banner** — Banner verde con accesso enterprise
- **Contatti** — Form validato + sidebar info
- **Footer** — Info sistema, navigazione, hash di certificazione

### Profondità Visiva & Atmosfera
- Grid tecnica a sfondo fisso + scanlines
- Texture noise SVG su tutto il body
- Layer radial gradient nella hero
- Overlay geometrici e transizioni tra sezioni
- Subtle grain per evitare flat black

### Hero Right Panel (Dashboard)
- Campi tabellari con field-label + field-value
- 4 metriche animate con barre, delta, threshold
- Raccomandazione con dot colorato
- Footer con timestamp live, hash SHA, badge CONFIDENTIAL
- Stato: RISERVATO (badge rosso)

### Data Visual Enhancement
- Barre metriche animate via IntersectionObserver
- Micro-bars animate on hover nelle data cards
- Numeri con counter animation (da 0 al valore target)
- Ghost bars + segmentazione sulle metric-bar-track
- Delta indicators (↑ ↔) colorati

### Typography Hierarchy
- Eyebrow labels uppercase con codice modulo
- Section headline massive
- Secondary labels, annotations, micro-text
- Font mono per tutti i valori tecnici (JetBrains Mono)

### Output Section
- Report mockup con struttura da documento classificato
- Metadata: ref, data, candidato anonimizzato, revisore, versione modello
- Metriche con barre animate
- Note analista, hash SHA-256, timestamp
- Feature icons con hover states tecnici

### Interazioni
- Scroll progress bar nella nav
- Active nav link tracking via scroll
- Typing effect sull'eyebrow dell'hero
- Cursor trail verde (solo desktop)
- Grid parallax lieve con mouse
- Module cards: sequential feature highlight on hover
- Metric rows: brightness pulse on hover
- Panel/report field rows: highlight on hover
- Micro-bars: animazione casuale on hover
- Form: validazione real-time + submit simulato con spinner

### Form Contatti
- Validazione campi obbligatori
- Validazione formato email
- Feedback errore per campo
- Messaggio di successo dopo submit
- Loading state con spinner

## 🗂️ Struttura File

```
index.html          — Pagina principale
css/
  style.css         — Tutti gli stili (dark dashboard premium)
js/
  main.js           — Micro-interazioni e animazioni tecniche
```

## 🔗 Navigazione (URI)

| Sezione | Ancora |
|---------|--------|
| Home / Hero | `#home` |
| Chi Siamo / Contesto | `#chi-siamo` |
| Come Funziona / Processo | `#come-funziona` |
| Output | `#output` |
| Contatti | `#contatti` |

## 🎨 Design System

### Palette
| Token | Valore | Uso |
|-------|--------|-----|
| `--black` | `#080A0D` | Background principale |
| `--green-bright` | `#4DAB7A` | Accento positivo, CTA |
| `--yellow-bright` | `#E2BB3A` | Warning, attenzione |
| `--red-bright` | `#D04040` | Rischio, critico |
| `--white` | `#F0F2F5` | Testo principale |

### Font
- **Inter** — Headlines, body, UI
- **JetBrains Mono** — Dati tecnici, codici, timestamp, metriche

## 📚 Knowledge Base RATIO — Insights (23 Articoli IT + EN)

### Insight 23 — "Il rischio di una decisione dipende anche dalla possibilità di tornare indietro." (11 Novembre 2026)
- `insight-23.html` + `en_insight-23.html`
- Nuovo framework: **Modello RATIO delle Condizioni di Uscita** (Impegno → Esposizione → Flessibilità → Segnali → Condizioni di Uscita → Giudizio)
- Nuovo framework: **Verifica RATIO della Reversibilità** (7 domande)
- Concetto: **Esposizione dell'Impegno** / Reversibilità Progettata / Costo Sommerso
- `.cover-23` aggiunto a `insights.css`
- Cards aggiunte in `insights.html` + `en_insights.html`; backlink bidirezionale insight-22 ↔ insight-23 (IT+EN)
- sitemap.xml aggiornato

### Insight 22 — "La qualità delle decisioni si misura anche da ciò che scegliamo di non fare." (4 Novembre 2026)
- `insight-22.html` + `en_insight-22.html`
- Nuovo framework: **Modello RATIO dei Compromessi Strategici** (Valore → Coerenza → Capacità → Rinuncia → Flessibilità)
- Nuovo framework: **Verifica RATIO della Disciplina Strategica** (7 domande)
- Concetto: **Costo Opportunità Strategico** / Compromesso Strategico Consapevole
- `.cover-22` aggiunto a `insights.css`
- Cards aggiunte in `insights.html` + `en_insights.html`; backlink bidirezionale insight-21 ↔ insight-22 (IT+EN)
- sitemap.xml aggiornato
- Nuova variante colore `.ase-val.red` aggiunta al framework `article-scenario-eval`

### Insight 21 — "Il rischio più grande può non essere in una decisione. Ma nella somma di tutte le decisioni." (28 Ottobre 2026)
- `insight-21.html` + `en_insight-21.html`
- Nuovo framework: **Mappa RATIO del Portafoglio Decisionale** (Decisioni → Assunzioni Condivise → Capacità → Interdipendenze → Esposizione Complessiva)
- Nuovo framework: **Verifica RATIO del Portafoglio Decisionale** (7 domande)
- Concetto: **Rischio di Concentrazione Decisionale** (Decision Portfolio Risk)
- `.cover-21` aggiunto a `insights.css`
- Cards aggiunte in `insights.html` + `en_insights.html`; backlink bidirezionale insight-20 ↔ insight-21 (IT+EN)
- sitemap.xml aggiornato

### Insight 20 — "Una decisione non smette di essere rischiosa quando iniziamo a eseguirla." (21 Ottobre 2026)
- `insight-20.html` + `en_insight-20.html`
- Nuovo framework: **Monitor RATIO delle Assunzioni Decisionali** (Assunzione → Evidenza → Segnale → Soglia → Valutazione)
- Concetto: **Deriva delle Assunzioni Decisionali** (Assumption Drift)
- `.cover-20` aggiunto a `insights.css`
- Cards aggiunte in `insights.html` + `en_insights.html`; backlink bidirezionale insight-19 ↔ insight-20
- sitemap.xml aggiornato (aggiunte anche le voci mancanti per insight-19/en_insight-19)


| # | Titolo IT | Titolo EN | Data | Cover |
|---|-----------|-----------|------|-------|
| 1 | insight-1.html | en_insight-1.html | 2026 | cover-1 |
| 2 | insight-2.html | en_insight-2.html | 2026 | cover-2 |
| 3 | insight-3.html | en_insight-3.html | 2026 | cover-3 |
| 4 | insight-4.html | en_insight-4.html | 2026 | cover-4 |
| 5 | insight-5.html | en_insight-5.html | 2026 | cover-5 |
| 6 | insight-6.html | en_insight-6.html | 2026-07-01 | cover-6 |
| 7 | insight-7.html | en_insight-7.html | 2026-07-06 | cover-7 |
| 8 | insight-8.html | en_insight-8.html | 2026-07-22 | cover-8 |
| 9 | insight-9.html | en_insight-9.html | 2026-08-08 | cover-9 |

### Insight 9 — Elementi Speciali
- **Signal Flow Diagram** — 4 step (Segnale → Interpretazione → Problema → Decisione) con punto di vulnerabilità evidenziato in ambra
- **Problem Frame Test Table** — 5 domande × 2 colonne (framework proprietario RATIO)
- **Due Architetture Decisionali** — comparativo a 2 colonne (Approccio A / B)
- **Decision Stress Test Box** — 6 domande con chiusura verde
- **Founder Quote** — Cristiano Ludovisi
- **Nessuna statistica inventata** — solo framework qualitativi RATIO

## ⚠️ Features Non Ancora Implementate

- Backend per form (attualmente simulato)
- CMS per aggiornamento contenuti
- Sistema autenticazione per area riservata
- Analytics/tracking avanzato

## 🚀 Prossimi Passi Consigliati

1. Collegare il form a un backend reale (es. Formspree, Netlify Forms)
2. Aggiungere Insight #10 quando disponibile
3. Implementare una sezione casi studio con report anonimizzati
4. Aggiungere search/filter nella pagina insights
5. Ottimizzare performance (font preload, lazy loading immagini)

## 📡 Deploy

Per pubblicare il sito, vai alla scheda **Publish** e premi il pulsante di pubblicazione.
