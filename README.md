# Photovoltaic System

A Node.js + Express backend with a React frontend for managing photovoltaic system projects.

## Project structure

- `app.js` - Backend entrypoint and server setup
- `routes/` - Express routes
- `controller/` - Request handlers
- `model/` - Mongoose schemas
- `model/projectSchema.js` - project/product nested schema definitions
- `middleware/` - Authentication middleware
- `utils/` - Helper utilities
- `view/frontend/` - React frontend application

## Getting started

### Prerequisites

- Node.js 18+ or 20+
- npm
- MongoDB connection string

### Environment

Create a `.env` file in the project root with:

```
PORT=5000
DB=<your-mongodb-uri>
SECRET_KEY=<jwt-secret>
PASS=<email-password>
CORS_ORIGIN=http://localhost:3000
WEATHER_API_KEY=<your-weather-api-key>
EMAIL_SERVICE=gmail
EMAIL_SENDER=<your-email@example.com>
```

You can copy the sample from `.env.example` and update the values.

### Install dependencies

```bash
npm install
cd view/frontend
npm install
```

### Run locally

```bash
npm run dev
```

Then open `http://localhost:5000` for backend and `http://localhost:3000` for frontend if it is run separately.

## Docker

Build the Docker image:

```bash
docker build -t photovoltaic-system .
```

Run the container:

```bash
docker run -d -p 5000:5000 --env-file .env photovoltaic-system
```

## Notes

- The current backend uses `app.js` as the server entrypoint.
- Frontend production assets are built inside the Docker image and served from `view/frontend/build`.
- Move any API keys or secrets into `.env` and never commit them to source control.
