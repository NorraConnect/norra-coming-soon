# Norra – website (binnenkort)

De informatieve website van Norra, zolang het platform zelf nog niet live is. Het is een kopie van de websitepagina's uit het platform (zelfde teksten, ontwerp en pagina's), maar zonder accounts, formulieren of database.

- **Alles wat een account nodig heeft** (inloggen, account maken, hulp vragen, aanmelden om te helpen, hulpvragen in de buurt) leidt naar een pagina die uitlegt dat dit binnenkort komt.
- **Formulieren** (contact, aanmelden voor uw regio) zijn vervangen door een korte melding dat ze binnenkort komen.
- **Gegevens uit de database** van het platform (soorten hulp, prijsband, servicekosten, annuleerregels) staan vast in `src/modules/site/data.ts`. Verandert het platform, pas ze dan hier aan.

## Techniek

Next.js (App Router) met `output: "export"`: de build maakt gewone HTML-bestanden in `out/`. Teksten staan in `messages/` (u-vorm, B1).

## Ontwerp V2

Een kleurrijker, moderner ontwerp: witte en zachte pastelvlakken, felle paarse, groene en gele blokken met ronde hoeken, en een schuine rand tussen de secties.

- **Kleuren** staan als tokens in `src/app/globals.css`: paars `#4902F9`, diep paars `#3101A6`, lavendel `#9973F9`, helderblauw `#5C92FF`, groen `#417360` (hoofdknop), geel `#FFD900`, zacht lila `#EEEAF9` en zacht blauw `#DDE7FF`. Elk paar tekst/achtergrond haalt WCAG AA: witte tekst op paars en groen, donkere tekst op lavendel, helderblauw en geel.
- **Soorten hulp** hebben elk een eigen volle kleur (`--dienst-solid`), met een zachte tint (`--dienst-bg`) voor kleine vlakken.
- **Lettertype**: Figtree (open licentie) voor alle tekst; Lexend Exa alleen voor het woordmerk "norra". Beide zelf gehost via `next/font`.
- **Secties** (`Band` in `src/components/site/blocks.tsx`) hebben een kleur (`tone`) en standaard een schuine bovenrand in hun eigen kleur (`edge`, `mirror`).

```bash
pnpm install
pnpm dev        # ontwikkelen op http://localhost:4400
pnpm build      # statische site in out/
pnpm preview    # out/ bekijken op http://localhost:4401
pnpm typecheck
```

## Publiceren

Elke push naar `main` bouwt de site en zet hem op GitHub Pages (`.github/workflows/pages.yml`). Zonder eigen domein staat de site op `https://norraconnect.github.io/norra-coming-soon/`; de workflow zet dan zelf het juiste basispad (`BASE_PATH`). Met een eigen domein (Settings → Pages → Custom domain) is geen basispad nodig.

## Bijwerken vanuit het platform

De pagina's staan in `src/app/(site)/`, de bouwstenen in `src/components/site/` en de teksten in `messages/site/`. Wijzigt een websitepagina in het platform, neem dan dezelfde wijziging hier over.
