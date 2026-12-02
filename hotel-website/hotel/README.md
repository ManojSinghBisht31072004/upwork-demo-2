# ResaNord — Svensk resejämförelseplattform (Prototyp)

ResaNord är en modern, redaktionell webbapplikation för att jämföra paketresor, hotell och destinationer från nordiska researrangörer. Projektet är byggt som en fristående, portabel Vite + React + TypeScript-applikation med lokal exempeldata och fullt stöd för driftsättning på Vercel.

## Förutsättningar

- **Node.js 18+** (rekommenderas: Node.js 20 LTS eller nyare)
- **npm** (medföljer Node.js)

## Kom igång lokalt

```bash
npm install
npm run dev
```

Utvecklingsservern startar på `http://localhost:3000`.

### Övriga skript

- `npm start` — Startar utvecklingsservern på port 3000
- `npm run build` — Kontrollerar TypeScript och bygger produktionsfiler till `dist/`
- `npm run preview` — Förhandsgranskar produktionsbygget lokalt
- `npm run lint` — Kör typkontroll med `tsc --noEmit`

## Mappstruktur

```text
public/
  favicon.svg           # Webbplatsens ikon
  images/               # Alla lokala bilder och SVG-tillgångar (/images/...)
src/
  components/           # Återanvändbara gränssnittskomponenter
  data/                 # Lokal exempeldata (destinationer, paketresor, guider)
  hooks/                # React-hooks (t.ex. sparade favoriter i localStorage)
  pages/                # Sidvyer (Startsida, Sökresultat, Erbjudande, Inspiration, Info)
  types/                # TypeScript-gränssnitt och datamodeller
  utils/                # Formatering av valuta (SEK), datum och flygtid
  config.ts             # Centrala inställningar för varumärke, färger och sökval
  App.tsx               # Routing och övergripande layout
  index.css             # Global stilmall och Tailwind CSS-tema
```

## Så lägger du till en ny sida eller komponent

1. **Ny komponent:** Skapa en fil i `src/components/MinKomponent.tsx` och importera den där den ska användas.
2. **Ny sida:** Skapa en sidkomponent i `src/pages/MinSida.tsx` och registrera en ny `<Route>` i `src/App.tsx`.
3. **Nya reseerbjudanden:** Lägg till objekt i `src/data/offers.ts` enligt typdefinitionen `TravelOffer` i `src/types/travel.ts`.

## Hantera beroenden

- Lägg till paket: `npm install <paketnamn>`
- Uppdatera paket: `npm update <paketnamn>`
- Ta bort paket: `npm uninstall <paketnamn>`

## Bilder och statiska tillgångar

Lägg alla nya bilder i `public/images/` med gemener och bindestreck (t.ex. `public/images/kreta-hotell.jpg`) och referera till dem med rotrelativ sökväg i koden:

```tsx
<img src="/images/kreta-hotell.jpg" alt="Beskrivning" />
```

## Driftsättning på Vercel

Projektet är förkonfigurerat för standardinställningarna i Vercel:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **SPA Routing:** `vercel.json` innehåller omskrivningsregler så att siduppdateringar på undersidor som `/resor` och `/erbjudande/:id` fungerar korrekt.
