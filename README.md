# Weather API

A robust Node.js/Express REST API for fetching weather data from OpenWeatherMap with caching and rate limiting.

## Features
- **Current Weather**: By city name or coordinates.
- **Forecast**: 3-day daily forecast.
- **Caching**: 10-minute cache for API responses to save quota and improve speed.
- **Security**: API Key authentication (`x-api-key`) and Rate Limiting.

## Setup

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Configuration**
    Create a `.env` file in the root directory:
    ```env
    PORT=3000
    WEATHER_API_KEY=your_open_weather_map_key
    APP_API_KEY=your_secure_app_key
    ```

3.  **Run Locally**
    - Development: `npm run dev`
    - Production: `npm run build && npm start`

## API Endpoints

**Authentication**: All requests must include the header `x-api-key: <APP_API_KEY>`.

### 1. Get Current Weather (City)
`GET /weather?city=<city>`

**Example:**
```bash
curl -H "x-api-key: my-secret-api-key" "http://localhost:3000/weather?city=London"
```

### 2. Get Current Weather (Coordinates)
`GET /weather?lat=<lat>&lon=<lon>`

**Example:**
```bash
curl -H "x-api-key: my-secret-api-key" "http://localhost:3000/weather?lat=51.5&lon=-0.12"
```

### 3. Get Forecast
`GET /forecast/daily?city=<city>&days=3`

**Example:**
```bash
curl -H "x-api-key: my-secret-api-key" "http://localhost:3000/forecast/daily?city=London&days=3"
```
