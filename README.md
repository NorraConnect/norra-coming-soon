# Norra – website (binnenkort)

De informatieve website van Norra, zolang het platform zelf nog niet live is. Het is een kopie van de websitepagina's uit het platform (zelfde teksten, ontwerp en pagina's), maar zonder accounts, formulieren of database.

- **Alles wat een account nodig heeft** (inloggen, account maken, hulp vragen, aanmelden om te helpen, hulpvragen in de buurt) leidt naar een pagina die uitlegt dat dit binnenkort komt.
- **Formulieren** (contact, aanmelden voor uw regio) zijn vervangen door een korte melding dat ze binnenkort komen.
- **Gegevens uit de database** van het platform (soorten hulp, prijsband, servicekosten, annuleerregels) staan vast in `src/modules/site/data.ts`. Verandert het platform, pas ze dan hier aan.

## Techniek

Next.js (App Router) met `output: "export"`: de build maakt gewone HTML-bestanden in `out/`. Teksten staan in `messages/` (u-vorm, B1).

## Ontwerp

Een rustig, licht ontwerp (prototype van Luuk, 3 december) met hier en daar kleur.

- **Zachte achtergrond** (`.soft-ground` en `SoftGround` in `src/components/site/soft-ground.tsx`): een verloop van lila naar perzik met twee zwevende lichtvlekken en een bewegende golf onderaan. Bovenaan elke pagina en bij "Zo werkt het" op de homepagina. De golf neemt vanzelf de kleur van de volgende sectie aan.
- **Kleuren** (tokens in `src/app/globals.css`): violet `#4902F9` (schakelaars, cijfers, links, logo), donker indigo `#261D4F` (koppen en hoofdknoppen op zachte vlakken), `#4D4670` (lopende tekst op zachte vlakken), lichtlila `#EEEAF9` (vlakken en blokken), licht lavendel `#CBB9FF` (mededeling, golf, accenten), groen `#0F7D5F` (knop "Ik zoek hulp" op witte vlakken).
- **Soorten hulp** hebben elk een eigen volle kleur met witte tekst: jadegroen `#0F7D5F`, lavendel `#7650EE`, blauw `#2F64E0`, paars `#4902F9`, grasgroen `#2E7D32` en nachtblauw `#1F3A7A`.
- **Regels**: op een volle kleur witte tekst, op een zacht vlak donkere tekst. Blokken op een zacht vlak hebben een donkere indigo knop (`variant="ink"`). Geen volle paarse banden meer; die zijn lichtlila.
- **Homepagina**: een hero met de keuze "Ik zoek hulp / Ik wil helpen" en een fotokaart die elke 6 seconden wisselt (met pauzeknop), een doorlopende kaartenrij voor de soorten hulp, en stappen die na elkaar oplichten. Alles staat stil bij "minder beweging".
- **Lettertype**: Figtree voor alle tekst; Lexend Exa alleen voor het woordmerk "norra". Beide zelf gehost via `next/font`.
- **Foto's**: de soorten hulp en de fotokaart gebruiken de foto's `public/images/hulp-*.jpg`; de voorbeeldverhalen houden de foto's die bij hun tekst passen.

## Publiceren

Elke push naar `main` zet de site op twee plekken:

- **Vercel** (het eigen domein): `vercel.json` vertelt Vercel dat het `pnpm build` draait en de statische bestanden uit `out/` serveert, met een paar beveiligingsheaders. Daardoor hangt het niet af van de framework-instelling in het Vercel-dashboard.
- **GitHub Pages** (`.github/workflows/pages.yml`): `https://norraconnect.github.io/norra-coming-soon/`, met het juiste basispad (`BASE_PATH`) dat de workflow zelf zet.

Node.js 22 (LTS) is vastgezet in `package.json`, gelijk aan het platform.

## Bijwerken vanuit het platform

De pagina's staan in `src/app/(site)/`, de bouwstenen in `src/components/site/` en de teksten in `messages/site/`. Wijzigt een websitepagina in het platform, neem dan dezelfde wijziging hier over.
