# Wethearly - Weather Dashboard

A responsive React weather app. Search any city and you get current conditions, a "Today's Highlights" panel (pressure, wind, sunrise and sunset, humidity, visibility) and a 5-day forecast with a temperature chart.

**Live:** https://nadareda-dev.github.io/wethearly/

This was a team project in **ITC Round 4** (Digital Egypt Pioneers Initiative, DEPI). The original team repository is [ItcProjects-R4/SHR4_SWD2_S1_PROJECT3](https://github.com/ItcProjects-R4/SHR4_SWD2_S1_PROJECT3); the full team documentation is in `Wethearly_Documentation_Final.pdf`.

Team: Aya Shoman (frontend and logic), Nada Reda (UI/UX design and frontend), Menna Shaker (QA), Maximos Helmy (core logic and API integration), Adel Abdelhalim (presentation and documentation).

## Stack

- React 19 (Create React App), React Router
- Axios and fetch for the API calls
- Recharts for the forecast chart
- Plain CSS3: flexbox, grid, keyframe animations, responsive media queries
- [OpenWeatherMap](https://openweathermap.org/api) for current weather and the 5-day forecast, [Pexels](https://www.pexels.com/api/) for the city photos

## Structure

| Path | What is there |
| --- | --- |
| `src/pages/home` | Landing page with the search bar and the animated cloud layers |
| `src/pages/weather` | The dashboard: current conditions and today's highlights |
| `src/pages/forcast` | 5-day forecast page with the temperature chart |
| `src/components/searchbar` | The city search input and button |
| `src/services/weatherapi.js` | Current weather and forecast calls |
| `src/services/imgapi.js` | City photo lookup, with a fallback image |

## Run it locally

```bash
npm install
cp .env.example .env     # then add your own free keys
npm start                # http://localhost:3000
```

The two keys are read from `.env` at build time (`REACT_APP_OPENWEATHER_API_KEY`, `REACT_APP_PEXELS_API_KEY`); `.env` is not committed. Without keys the app still loads: the dashboard falls back to built-in sample data when the API call fails, which is how the team kept the demo safe during presentations.

## About the keys used by the live demo

The deployed build in `docs/` was built with the OpenWeatherMap and Pexels keys from the original team repository, so the live demo shows real weather. Those keys are the team's, not mine; for your own copy, put your own free keys in `.env` as above.

## Deployment

`docs/` holds the production build and GitHub Pages serves it from the `main` branch (`/docs` folder). Routing uses hash URLs so that every page and a browser refresh work on Pages without a server rewrite.
