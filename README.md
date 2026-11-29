# Norra – website (binnenkort)

De informatieve website van Norra, zolang het platform zelf nog niet live is. Het is een kopie van de websitepagina's uit het platform (zelfde teksten, ontwerp en pagina's), maar zonder accounts, formulieren of database.

- **Alles wat een account nodig heeft** (inloggen, account maken, hulp vragen, aanmelden om te helpen, hulpvragen in de buurt) leidt naar een pagina die uitlegt dat dit binnenkort komt.
- **Formulieren** (contact, aanmelden voor uw regio) zijn vervangen door een korte melding dat ze binnenkort komen.
- **Gegevens uit de database** van het platform (soorten hulp, prijsband, servicekosten, annuleerregels) staan vast in `src/modules/site/data.ts`. Verandert het platform, pas ze dan hier aan.

## Techniek

Next.js (App Router) met `output: "export"`: de build maakt gewone HTML-bestanden in `out/`. Teksten staan in `messages/` (u-vorm, B1).

## Ontwerp V2

Een kleurrijker, moderner ontwerp: vooral wit en zachte pastelvlakken, met hier en daar een fel gekleurde sectie, ronde blokken en een schuine rand tussen de secties.

- **Kleuren** staan als tokens in `src/app/globals.css`: paars `#4902F9`, diep paars `#3101A6` (footer), jadegroen `#0F7D5F` (hoofdknop), licht lavendel `#CBB9FF` (kleine accenten), zacht lila `#EEEAF9` en zacht blauw `#DDE7FF`. Nachtblauw `#1C2B4A` komt uit het eerste Norra-ontwerp.
- **Soorten hulp** hebben elk een eigen volle kleur met witte tekst: jadegroen `#0F7D5F`, lavendel `#7650EE`, blauw `#2F64E0`, paars `#4902F9`, grasgroen `#2E7D32` en nachtblauw `#1F3A7A` (andere hulpvraag). Alle zes zijn even fel, zodat geen kleur eruit springt. Daarnaast een zachte tint voor kleine vlakken.
- **Regels voor kleurgebruik**: op een volle kleur staat altijd witte tekst, op een zacht vlak altijd donkere tekst. Nooit twee volle secties achter elkaar; daartussen wit of een zacht vlak. Een knop op een volle kleur is wit met donkere tekst; op wit of een zacht vlak is de hoofdknop groen en de tweede knop paars. Elk paar haalt WCAG AA (witte tekst op de dienstkleuren minimaal 5:1).
- **Lettertype**: Figtree (open licentie) voor alle tekst; Lexend Exa alleen voor het woordmerk "norra". Beide zelf gehost via `next/font`.
- **Menu**: zes items, "Bel Norra" en "Inloggen" als gewone links, op één regel vanaf 1280 px; daaronder een menuknop.
- **Secties** (`Band` in `src/components/site/blocks.tsx`) hebben een kleur (`tone`) en standaard een rustige schuine bovenrand in hun eigen kleur. Andere vormen via `edge`: `kink` (alleen onder de hero), `wave` (één keer, naar Zo werkt het) en `arc` (naar de footer).

## Publiceren

Elke push naar `main` zet de site op twee plekken:

- **Vercel** (het eigen domein): `vercel.json` vertelt Vercel dat het `pnpm build` draait en de statische bestanden uit `out/` serveert, met een paar beveiligingsheaders. Daardoor hangt het niet af van de framework-instelling in het Vercel-dashboard.
- **GitHub Pages** (`.github/workflows/pages.yml`): `https://norraconnect.github.io/norra-coming-soon/`, met het juiste basispad (`BASE_PATH`) dat de workflow zelf zet.

Node.js 22 (LTS) is vastgezet in `package.json`, gelijk aan het platform.

## Bijwerken vanuit het platform

De pagina's staan in `src/app/(site)/`, de bouwstenen in `src/components/site/` en de teksten in `messages/site/`. Wijzigt een websitepagina in het platform, neem dan dezelfde wijziging hier over.
