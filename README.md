# Norra – website (binnenkort)

De informatieve website van Norra, zolang het platform zelf nog niet live is. Het is een kopie van de websitepagina's uit het platform (zelfde teksten, ontwerp en pagina's), maar zonder accounts, formulieren of database.

- **Alles wat een account nodig heeft** (inloggen, account maken, hulp vragen, aanmelden om te helpen, hulpvragen in de buurt) heeft het label **Binnenkort** en leidt naar een pagina die uitlegt dat dit eraan komt.
- **Formulieren** (contact, aanmelden voor uw regio) zijn vervangen door een korte melding dat ze binnenkort komen.
- **Gegevens uit de database** van het platform (soorten hulp, prijsband, servicekosten, annuleerregels) staan vast in `src/modules/site/data.ts`. Verandert het platform, pas ze dan hier aan.

## Techniek

Next.js (App Router) met `output: "export"`: de build maakt gewone HTML-bestanden in `out/`. Teksten staan in `messages/` (u-vorm, B1), het ontwerp volgt het Norra-ontwerpsysteem (Tailwind, Lexend en Lexend Exa, zelf gehost via `next/font`).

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

De pagina's staan in `src/app/(site)/`, de bouwstenen in `src/components/site/` en de teksten in `messages/site/`. Wijzigt een websitepagina in het platform, neem dan dezelfde wijziging hier over. Links naar delen die nog niet live zijn, krijgen vanzelf het label Binnenkort (`src/lib/coming-soon.ts`).
