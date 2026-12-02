const express = require("express");
const { countries, continents, currencies, languages } = require("./data");

const app = express();
const PORT = process.env.PORT || 3000;

const apiInfo = {
  name: "WorldAtlas Country Information Service",
  version: "1.0.0",
  description: "Read-only geographical information about countries, continents, currencies and languages for educational applications.",
  endpoints: [
    { method: "GET", path: "/", description: "Returns information about this service and its endpoints." },
    { method: "GET", path: "/countries", description: "Returns the list of countries." },
    { method: "GET", path: "/continents", description: "Returns the list of all seven continents." },
    { method: "GET", path: "/currencies", description: "Returns the list of currencies used by the countries." },
    { method: "GET", path: "/languages", description: "Returns the list of languages spoken in the countries." },
  ],
};

function getApiInfo(req, res) {
  res.status(200).json(apiInfo);
}

function getCountries(req, res) {
  res.status(200).json({ totalCountries: countries.length, countries });
}

function getContinents(req, res) {
  res.status(200).json({ totalContinents: continents.length, continents });
}

function getCurrencies(req, res) {
  res.status(200).json({ totalCurrencies: currencies.length, currencies });
}

function getLanguages(req, res) {
  res.status(200).json({ totalLanguages: languages.length, languages });
}

app.get("/", getApiInfo);
app.get("/countries", getCountries);
app.get("/continents", getContinents);
app.get("/currencies", getCurrencies);
app.get("/languages", getLanguages);

app.listen(PORT, () => {
  console.log(`WorldAtlas Country Information Service is listening on http://localhost:${PORT}`);
});
