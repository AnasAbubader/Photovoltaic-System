# Frontend for Photovoltaic System

This is the React frontend application for the Photovoltaic System project.

## Setup

Create a `.env` file in `view/frontend` with:

```
REACT_APP_API_URL=http://localhost:5000/api/
REACT_APP_WEATHER_API_KEY=your_weather_api_key
```

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm start
```

## Notes

- API calls now use a centralized axios client at `src/api/index.js`.
- Auth tokens are sent via `Authorization: Bearer <token>`.
- External weather requests use `REACT_APP_WEATHER_API_KEY`.
