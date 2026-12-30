# Norra – website (binnenkort)

De informatieve website van Norra, zolang het platform zelf nog niet live is. Het is een kopie van de websitepagina's uit het platform (zelfde teksten, ontwerp en pagina's), maar zonder accounts, formulieren of database.

- **Alles wat een account nodig heeft** (inloggen, account maken, hulp vragen, aanmelden om te helpen, hulpvragen in de buurt) leidt naar een pagina die uitlegt dat dit binnenkort komt.
- **Formulieren** (contact, aanmelden voor uw regio) zijn vervangen door een korte melding dat ze binnenkort komen.
- **Gegevens uit de database** van het platform (soorten hulp, prijsband, servicekosten, annuleerregels) staan vast in `src/modules/site/data.ts`. Verandert het platform, pas ze dan hier aan.

## Techniek

Next.js (App Router) met `output: "export"`: de build maakt gewone HTML-bestanden in `out/`. Teksten staan in `messages/` (u-vorm, B1).

## Ontwerp

Een rustig, warm ontwerp in donkerblauw, zand en zachtgroen (aangeleverd op 29 december).

- **Kleuren** (tokens in `src/app/globals.css`): donkerblauw voor koppen, knoppen en de donkere vlakken, zand voor rustige vlakken, zachtgroen voor accenten en de belvlakken. Op blauw staat witte tekst, op zand en groen altijd donkere tekst.
- **Lettertypes**: Figtree voor alle tekst en Newsreader cursief voor de nadruk in koppen (`<em>` in de teksten). Beide zelf gehost via `next/font`.
- **Opmaak**: de klassen van de bouwstenen staan in `src/app/site.css`, de bijbehorende componenten in `src/components/site/blocks.tsx`. Koppen met `<em>` toont een pagina met `t.rich(sleutel, emphasis)`.
- **Schermmaten**: telefoon, tablet vanaf 680 pixels (`tablet:`) en laptop vanaf 1080 pixels (`laptop:`). Tot 1080 pixels staat de navigatie achter de knop "Menu".
- **Foto's**: `src/components/site/photo.tsx` noemt alle foto's in `public/images/`. Per pagina staat welk deel in beeld blijft (`object-[x_y]`).
- **Icoon** in het browsertabblad: de "n" uit het woordmerk, wit op donkerblauw (`src/app/icon.svg`, `favicon.ico` en `apple-icon.png` voor het beginscherm van een telefoon).
- **Bellen**: het nummer bovenaan gaat naar de contactpagina; de nummers in de tekst en onderaan bellen direct.

## Publiceren

Elke push naar `main` zet de site op twee plekken:

- **Vercel** (het eigen domein): `vercel.json` vertelt Vercel dat het `pnpm build` draait en de statische bestanden uit `out/` serveert, met een paar beveiligingsheaders. Daardoor hangt het niet af van de framework-instelling in het Vercel-dashboard.
- **GitHub Pages** (`.github/workflows/pages.yml`): `https://norraconnect.github.io/norra-coming-soon/`, met het juiste basispad (`BASE_PATH`) dat de workflow zelf zet.

Node.js 22 (LTS) is vastgezet in `package.json`, gelijk aan het platform.

## Bijwerken vanuit het platform

De pagina's staan in `src/app/(site)/`, de bouwstenen in `src/components/site/` en de teksten in `messages/site/`. Wijzigt een websitepagina in het platform, neem dan dezelfde wijziging hier over.
