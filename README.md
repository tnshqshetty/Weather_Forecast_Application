# 🌦️ Weather Forecast Application

A full-stack weather forecasting web application that provides real-time weather conditions, hourly forecasts, multi-day forecasts, weather alerts, and location-based weather information.

Built using React, TypeScript, Tailwind CSS, Node.js, and Express, with weather data powered by WeatherAPI.

---

## 📖 Overview

This application allows users to search for weather information for cities around the world, view detailed forecasts, track favorite locations, and access weather data based on their current location.

The project follows a full-stack architecture with a React frontend and an Express backend that securely handles WeatherAPI requests, keeping API keys protected from the client.

---

## ✨ Features

- Search weather by city name
- Current weather conditions
- Multi-day weather forecast
- Next 24 hours hourly forecast
- Browser geolocation weather lookup
- Dark / Light theme support
- Celsius / Fahrenheit toggle
- Favorite cities
- Recent searches
- Weather alerts (when available from WeatherAPI)
- Fully responsive design
- Smooth animations and modern UI
- Backend API key protection
- Rate limiting and caching
- Input validation and error handling

---

## 🛠️ Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Zustand

### Backend

- Node.js
- Express
- TypeScript

### APIs & Services

- WeatherAPI

---

## 📂 Project Structure

```text
client/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── types/
│   └── utils/

server/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── types/
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/tnshqshetty/Weather_Forecast_Application.git
cd Weather_Forecast_Application
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create the following files:

```text
server/.env
client/.env
```

Copy the values from:

```text
server/.env.example
client/.env.example
```

Add your WeatherAPI key to the server environment file:

```env
WEATHERAPI_KEY=your_api_key_here
```

### 4. Run the Application

Backend:

```bash
npm run dev:server
```

Frontend:

```bash
npm run dev:client
```

Frontend URL:

```text
http://localhost:5173
```

Backend URL:

```text
http://localhost:4000
```

---

## 🔌 API Endpoints

### Current Weather

```http
GET /api/weather/current?city=London
```

### Forecast

```http
GET /api/weather/forecast?city=London
```

### Location-Based Forecast

```http
GET /api/weather/location?lat=51.5072&lon=-0.1276
```

### Example Response

```json
{
  "location": {
    "name": "London",
    "country": "United Kingdom"
  },
  "current": {
    "tempC": 18.2,
    "condition": "Partly cloudy"
  },
  "daily": [
    {
      "date": "2026-06-04",
      "maxTempC": 21.5
    }
  ],
  "hourly": [
    {
      "time": "2026-06-04 13:00",
      "tempC": 18.4
    }
  ],
  "alerts": []
}
```

---

## 🌐 Deployment

### Frontend

Recommended platforms:

- Vercel
- Netlify

### Backend

Recommended platforms:

- Render
- Railway
- Fly.io

Required environment variables:

```env
WEATHERAPI_KEY=
CLIENT_ORIGIN=
```

Keep all API keys on the backend and never expose them in frontend code.

---

## 🔮 Future Improvements

- [ ] Search suggestions and autocomplete
- [ ] Better location disambiguation for cities with identical names
- [ ] Air Quality Index (AQI) integration
- [ ] Interactive weather maps
- [ ] Enhanced PWA support
- [ ] Multiple saved locations
- [ ] Additional weather analytics and insights

---

## 👨‍💻 Author

**Tanishq Shetty**

GitHub: https://github.com/tnshqshetty

---

## 📄 License

This project is intended for educational, learning, and portfolio purposes.