# Norra – tijdelijke website (binnenkort)

Een statische pagina die laat zien dat Norra eraan komt, tot het platform zelf live gaat. Geen build-stap, geen scripts, geen cookies en geen externe verzoeken: lettertypen, foto's en stijl staan allemaal in deze repo.

## Inhoud

- `index.html` – de pagina (teksten in u-vorm, B1)
- `assets/styles.css` – stijl volgens het Norra-ontwerpsysteem (kleuren, Lexend en Lexend Exa, scherpe hoeken, dienstkleuren)
- `assets/fonts/` – Lexend en Lexend Exa (variabel, Latin), zelf gehost; licentie in `OFL.txt`
- `assets/images/` – drie sfeerfoto's (gegenereerde beelden van fictieve personen); gebruiksrecht nog controleren voor de lancering
- `.nojekyll` – zorgt dat GitHub Pages de bestanden ongewijzigd serveert

## Lokaal bekijken

```bash
python3 -m http.server 4400
```

Open daarna http://localhost:4400.

## Online zetten met GitHub Pages

1. Repo-instellingen → Pages → Source: "Deploy from a branch", branch `main`, map `/ (root)`.
2. Eigen domein: vul het domein in bij Pages → Custom domain (GitHub maakt dan een `CNAME`-bestand), zet bij de domeinbeheerder de DNS-records die GitHub noemt en zet "Enforce HTTPS" aan.

## Beveiliging en privacy

- Content-Security-Policy via een meta-tag: alleen bestanden van dit domein, geen scripts, geen formulieren.
- Geen analytics, geen cookies, geen lettertypen of afbeeldingen van derden.
- GitHub Pages kan geen eigen HTTP-headers zetten; `frame-ancestors` en HSTS-instellingen zijn daarom niet mogelijk. Voor de echte website gelden de headers van het platform.
