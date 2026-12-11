# GardenFlow — Backend

Backend REST API aplikacije GardenFlow za planiranje i praćenje uzgoja povrća.

## Tehnologije

- Node.js (LTS, minimalno verzija 22)
- Express.js
- JSON
- dotenv (konfiguracija preko environment varijabli)

## Preduvjeti

- Node.js LTS (minimalno verzija 22)
- npm

## Instalacija

```bash
npm install
```

## Environment varijable

Kopiraj `.env.example` u `.env` i po potrebi prilagodi vrijednosti:

```bash
cp .env.example .env
```

| Varijabla | Opis | Primjer |
|-----------|------|---------|
| `PORT` | Port Express poslužitelja | `3000` |

## Lokalno pokretanje

Razvojni način rada (automatsko ponovno pokretanje pri promjenama):

```bash
npm run dev
```

Standardno pokretanje:

```bash
npm start
```

Poslužitelj će biti dostupan na `http://localhost:3000` (ili na portu iz `.env`).

## Provjera rada

Health endpoint:

```bash
GET http://localhost:3000/api/health
```

Očekivani odgovor:

```json
{
  "status": "ok",
  "service": "GardenFlow API",
  "timestamp": "..."
}
```

## Struktura

```
GardenFlow_be/
├── package.json
├── .env.example
└── src/
    └── server.js
```

## Napomena

Ovo je početna faza projekta. Autentifikacija, baza podataka i poslovna logika bit će dodavane postupno. MongoDB još nije povezan.
