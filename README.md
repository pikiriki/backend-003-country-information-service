# Backend 003 — Country Information Service

A read-only backend API for **WorldAtlas**, a fictional educational organization. It serves predefined geographical information about countries, continents, currencies and languages through five separate HTTP endpoints. Educational websites and applications can call this API.

Each category has its own endpoint. A client requests only the dataset it needs.

## Features

- Five independent `GET` endpoints, all served on one port
- 24 countries across all six inhabited continents
- All 7 continents, 21 currencies and 17 languages
- Every response is JSON with a count that matches the length of its array
- Undefined paths return `404 Not Found`

## Built with

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- npm
- Git

## Project structure

```
.
├── server.js           # Express app, request handlers and routes
├── data.js             # Predefined countries, continents, currencies and languages
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Getting started

### Prerequisites

- Node.js 18 or later
- npm

### Install dependencies

```bash
npm install
```

### Start the server

```bash
npm start
```

Expected output:

```
WorldAtlas Country Information Service is listening on http://localhost:3000
```

The server listens on port `3000` by default. To use a different port, set the `PORT` environment variable, for example `PORT=4000 npm start`.

### Stop the server

Press `Ctrl + C` in the terminal where the server is running. After the server stops, no endpoint responds. Run `npm start` again to bring every endpoint back.

## API endpoints

| Method | Path          | Responsibility                                          |
|--------|---------------|---------------------------------------------------------|
| GET    | `/`           | Returns information about the service and its endpoints |
| GET    | `/countries`  | Returns the list of countries                           |
| GET    | `/continents` | Returns the list of all seven continents                |
| GET    | `/currencies` | Returns the list of currencies used by the countries    |
| GET    | `/languages`  | Returns the list of languages spoken in the countries   |

A successful request returns `200 OK` with `Content-Type: application/json`. A request to any other path, or with any other method, returns `404 Not Found`.

### GET /

| Field         | Type   | Description                                              |
|---------------|--------|----------------------------------------------------------|
| `name`        | String | Service name                                             |
| `version`     | String | Service version                                          |
| `description` | String | Short description of the service                         |
| `endpoints`   | Array  | One object per endpoint: `method`, `path`, `description` |

```json
{
  "name": "WorldAtlas Country Information Service",
  "version": "1.0.0",
  "description": "Read-only geographical information about countries, continents, currencies and languages for educational applications.",
  "endpoints": [
    { "method": "GET", "path": "/", "description": "Returns information about this service and its endpoints." },
    { "method": "GET", "path": "/countries", "description": "Returns the list of countries." },
    { "method": "GET", "path": "/continents", "description": "Returns the list of all seven continents." },
    { "method": "GET", "path": "/currencies", "description": "Returns the list of currencies used by the countries." },
    { "method": "GET", "path": "/languages", "description": "Returns the list of languages spoken in the countries." }
  ]
}
```

### GET /countries

| Field            | Type    | Description                  |
|------------------|---------|------------------------------|
| `totalCountries` | Integer | Number of countries returned |
| `countries`      | Array   | Country objects              |

Each country:

| Field          | Type             | Description                             |
|----------------|------------------|-----------------------------------------|
| `id`           | Integer          | Unique identifier                       |
| `name`         | String           | Country name                            |
| `countryCode`  | String           | ISO 3166-1 alpha-2 code, unique         |
| `capital`      | String           | Capital city                            |
| `continent`    | String           | Name of a continent from `/continents`  |
| `population`   | Integer          | Illustrative population estimate        |
| `areaKm2`      | Number           | Area in square kilometres               |
| `currencyCode` | String           | Code of a currency from `/currencies`   |
| `languages`    | Array of strings | Codes of languages from `/languages`    |

```json
{
  "totalCountries": 24,
  "countries": [
    {
      "id": 1,
      "name": "India",
      "countryCode": "IN",
      "capital": "New Delhi",
      "continent": "Asia",
      "population": 1428000000,
      "areaKm2": 3287263,
      "currencyCode": "INR",
      "languages": ["hi", "en"]
    }
  ]
}
```

### GET /continents

| Field             | Type    | Description                   |
|-------------------|---------|-------------------------------|
| `totalContinents` | Integer | Number of continents returned |
| `continents`      | Array   | Continent objects             |

Each continent:

| Field                    | Type    | Description                           |
|--------------------------|---------|---------------------------------------|
| `id`                     | Integer | Unique identifier                     |
| `name`                   | String  | Continent name                        |
| `description`            | String  | Short description                     |
| `areaKm2`                | Number  | Approximate area in square kilometres |
| `isPermanentlyInhabited` | Boolean | `false` only for Antarctica           |

```json
{
  "totalContinents": 7,
  "continents": [
    {
      "id": 1,
      "name": "Africa",
      "description": "The second-largest continent, home to the Sahara Desert and the Nile River.",
      "areaKm2": 30370000,
      "isPermanentlyInhabited": true
    }
  ]
}
```

### GET /currencies

| Field             | Type    | Description                   |
|-------------------|---------|-------------------------------|
| `totalCurrencies` | Integer | Number of currencies returned |
| `currencies`      | Array   | Currency objects              |

Each currency:

| Field    | Type    | Description           |
|----------|---------|-----------------------|
| `id`     | Integer | Unique identifier     |
| `code`   | String  | ISO 4217 code, unique |
| `name`   | String  | Currency name         |
| `symbol` | String  | Currency symbol       |

```json
{
  "totalCurrencies": 21,
  "currencies": [
    { "id": 8, "code": "EUR", "name": "Euro", "symbol": "€" }
  ]
}
```

### GET /languages

| Field            | Type    | Description                  |
|------------------|---------|------------------------------|
| `totalLanguages` | Integer | Number of languages returned |
| `languages`      | Array   | Language objects             |

Each language:

| Field        | Type    | Description                           |
|--------------|---------|---------------------------------------|
| `id`         | Integer | Unique identifier                     |
| `code`       | String  | ISO 639-1 code, unique                |
| `name`       | String  | English name of the language          |
| `nativeName` | String  | Name of the language in that language |

```json
{
  "totalLanguages": 17,
  "languages": [
    { "id": 7, "code": "hi", "name": "Hindi", "nativeName": "हिन्दी" }
  ]
}
```

## Manual verification

Start the server with `npm start`, then run these commands in a second terminal.

Request each endpoint and check the status line and `Content-Type` header:

```bash
curl -i http://localhost:3000/
curl -i http://localhost:3000/countries
curl -i http://localhost:3000/continents
curl -i http://localhost:3000/currencies
curl -i http://localhost:3000/languages
```

Each command should print `HTTP/1.1 200 OK` and `Content-Type: application/json; charset=utf-8`, followed by the JSON for that endpoint only.

Request an undefined path:

```bash
curl -i http://localhost:3000/oceans
```

This should print `HTTP/1.1 404 Not Found`. Request any valid endpoint afterwards to confirm that the server still responds.

Request one endpoint repeatedly:

```bash
for i in $(seq 1 10); do curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/countries; done
```

Every line should read `200`.

You can also open any endpoint URL in a browser to view its JSON.

## Data limitations

- The data is fixed and kept in memory in `data.js`. Changing it requires editing the file and restarting the server.
- Population figures are rounded, illustrative estimates for teaching. They are not current official statistics.
- Area figures are approximate. Continent areas vary between sources.
- This project uses the seven-continent model and calls the Australian continent and the Pacific islands "Oceania".
- The country list is a sample of 24 countries, not every country in the world. The currency and language lists cover only what those countries use.
- Each country lists one currency and a selection of its main languages. Official status, regional languages and secondary currencies are not represented.
- No real-time geographical or economic data is provided.
