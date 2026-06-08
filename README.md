# Weather Forecast Web Application

A production-ready full-stack weather dashboard built with React, TypeScript, Tailwind CSS, Framer Motion, Zustand, Node.js, and Express.

## Features

- Search weather by city name
- Current weather conditions
- 7-day forecast when supported by your WeatherAPI.com plan
- Next 24 hours hourly forecast
- Browser geolocation weather lookup
- Celsius / Fahrenheit toggle
- Recent searches and favorite cities in localStorage
- Dark / light theme
- Weather alerts when returned by WeatherAPI.com
- Responsive, animated dashboard UI
- Backend API key protection, validation, rate limiting, CORS, and in-memory caching

## Project Structure

```text
client/
  src/
    components/
    context/
    hooks/
    pages/
    services/
    store/
    types/
    utils/
server/
  src/
    config/
    controllers/
    middleware/
    routes/
    services/
    types/
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. Add your WeatherAPI.com key to `server/.env`:

```bash
WEATHERAPI_KEY=your_weatherapi_key_here
```

4. Run both apps:

```bash
npm run dev:server
npm run dev:client
```

The frontend runs at `http://localhost:5173` and the backend runs at `http://localhost:4000`.

## API Endpoints

```http
GET /api/weather/current?city=London
GET /api/weather/forecast?city=London
GET /api/weather/location?lat=51.5072&lon=-0.1276
```

Example forecast response:

```json
{
  "location": { "name": "London", "country": "United Kingdom" },
  "current": { "tempC": 18.2, "condition": "Partly cloudy" },
  "daily": [{ "date": "2026-06-04", "maxTempC": 21.5 }],
  "hourly": [{ "time": "2026-06-04 13:00", "tempC": 18.4 }],
  "alerts": []
}
```

## Deployment

- Frontend: deploy `client` to Vercel. Set `VITE_API_URL` to your backend URL.
- Backend: deploy `server` to Render, Railway, or Fly.io. Set `WEATHERAPI_KEY` and `CLIENT_ORIGIN`.
- Keep the weather API key only on the backend.

## Weather API

This app uses WeatherAPI.com. Its forecast endpoint returns forecast data based on your subscription plan; the backend requests 7 days and the frontend displays whatever the API returns.
