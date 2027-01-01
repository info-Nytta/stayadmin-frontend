# StayAdmin – Szálláshely-adminisztráció

Angular-alapú webalkalmazás szálláshelyek és foglalások kezelésére.
A projekt a Webprogramozás tantárgy beadandó feladataként készül.

A frontend külön futó Express API-val kommunikál.

## Technológiák

- Angular és TypeScript
- HTML és SCSS
- Angular Router
- Reactive Forms
- HttpClient és RxJS
- SVG ikonok és helyben tárolt Inter betűtípus

## Elkészült funkciók

### Bejelentkezés és kijelentkezés

- Bejelentkezés felhasználónévvel és jelszóval.
- A kapott token és a felhasználónév tárolása a böngésző localStorage tárhelyén.
- Bejelentkezéshez kötött oldalak védelme route guarddal.
- Kijelentkezéskor a tárolt belépési adatok törlése.
- A védett API-kéréseknél érkező 401-es válasz kezelése:
  a belépési adatok törlése és átirányítás a bejelentkezési oldalra.
- Hibás belépési adatok és kapcsolódási hibák jelzése.
- Üres vagy csak szóközökből álló felhasználónév elutasítása.

### Áttekintés

- Szálláshely kiválasztása.
- A kiválasztott szálláshely összesítő adatainak megjelenítése.
- Legutóbbi foglalások megjelenítése.
- Közelgő érkezések megjelenítése.
- Betöltési állapotok és hibák jelzése.

### Szálláshelyek

- Szálláshelyek listázása.
- Keresés név alapján és szűrés kategória szerint.
- Új szálláshely létrehozása.
- Meglévő szálláshely adatainak módosítása.
- Szálláshely törlése.
- Standard, Superior és Family szobatípusok árainak kezelése.
- Kötelező mezők ellenőrzése.
- Csak szóközökből álló név, település és cím elutasítása.
- Negatív szobaárak elutasítása.
- Képmegjelenítés és képhibák kezelése.

### Foglalások

- Foglalások listázása.
- Szűrés státusz alapján.
- Függőben lévő, visszaigazolt és lemondott foglalások összesítése.
- Függőben lévő foglalás visszaigazolása.
- Függőben lévő vagy visszaigazolt foglalás lemondása.
- Megerősítés kérése a státuszmódosítások előtt.
- A lista frissítése sikeres módosítás után.

### Felület

- Reszponzív elrendezés.
- Fejléc, navigáció és lábléc.
- Aktív menüpont kiemelése.
- Egységes ikonok és lilás-kék színvilág.
- Betöltési, mentési és hibaállapotok visszajelzése.
- Ismételt űrlapbeküldés és párhuzamos státuszmódosítás megakadályozása.

## Fejlesztés alatt

A Vendégek menüpont jelenleg egy „fejlesztés alatt” oldalt jelenít meg.
A vendégek önálló kezelése még nem készült el.

## Helyi indítás

### Előfeltételek

- A projekt Angular-verziójával kompatibilis Node.js és npm.
- Git.
- A különálló Express API és annak működő konfigurációja.

### A frontend letöltése

```bash
git clone https://github.com/info-Nytta/stayadmin-frontend.git
cd stayadmin-frontend
```

### Függőségek telepítése

```bash
npm ci
```

### API-kapcsolat

Az API alapcíme a következő fájlban állítható be:

`src/app/services/api-url.ts`

Alapértelmezett értéke:

```typescript
export const API_URL = 'http://localhost:3000';
```

A backend külön indítandó a saját projektmappájából.
A frontend indítása önmagában nem indítja el az API-t.

A bejelentkezéshez a backendben létrehozott felhasználó adatai szükségesek.

### Fejlesztői szerver indítása

```bash
npm start
```

Az alkalmazás címe:

http://localhost:4200/

Forráskód-módosítás után a fejlesztői szerver automatikusan frissíti az oldalt.

## Build

```bash
npm run build
```

A parancs elkészíti az alkalmazás production buildjét.
A generált fájlok a `dist/` könyvtárba kerülnek.

## Tesztek

A konfigurált tesztfuttató indítása:

```bash
npm test
```

A projekt tesztfájlokat is tartalmaz; ezek megléte önmagában nem jelent
teljes funkcionális tesztlefedettséget.

## A forráskód felépítése

| Hely | Feladat |
| --- | --- |
| `src/app/pages/` | Az alkalmazás oldalai |
| `src/app/components/` | Újrafelhasználható felületi elemek |
| `src/app/services/` | API-hívások és bejelentkezés-kezelés |
| `src/app/models/` | TypeScript adatmodellek |
| `src/app/guards/` | Bejelentkezéshez kötött útvonalak védelme |
| `src/app/interceptors/` | HTTP-hibák központi kezelése |
| `src/app/app.routes.ts` | Útvonalak és átirányítások |
| `src/styles.scss` | Globális stílusok |
| `public/icons/` | SVG ikonok |
| `public/fonts/` | Helyben tárolt betűtípus |

## Főbb útvonalak

| Útvonal | Oldal |
| --- | --- |
| `/login` | Bejelentkezés |
| `/summary` | Áttekintés |
| `/stays` | Szálláshelyek |
| `/stayedit` | Új szálláshely |
| `/stayedit/:id` | Szálláshely szerkesztése |
| `/booking` | Foglalások |
| `/guests` | Vendégek – fejlesztés alatt |

Az üres és az ismeretlen útvonalak az áttekintésre irányítanak.
A védett oldalak megnyitásához bejelentkezés szükséges.

## Online demó

Az alkalmazás működése az alábbi címen kipróbálható:

**[StayAdmin – Online demó](https://nytta.hu/ekke/web-prog4-gy/)**

A demó külön repóban karbantartott, PHP API-val működő változat.
A felület és a főbb funkciók bemutatását szolgálja; az ebben a repóban
található eredeti frontend Express API-hoz kapcsolódik.