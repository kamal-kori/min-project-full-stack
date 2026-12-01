# Car Collection

A beginner-friendly MERN mini project for managing a personal car collection.

## Requirements

- Node.js LTS and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Configure and run the backend

In a terminal:

```powershell
cd Car-Collection\backend
Copy-Item .env.example .env
npm install
npm run dev
```

The API starts at `http://localhost:5000`. Update `backend\.env` if your MongoDB connection string differs.

## Configure and run the frontend

Open a second terminal:

```powershell
cd Car-Collection\frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## API endpoints

- `GET /api/cars` — list cars; optional `search`, `brand`, and `fuelType` query filters
- `GET /api/cars/:id` — get one car
- `POST /api/cars` — create a car (`multipart/form-data`, optional image field named `image`)
- `PUT /api/cars/:id` — update a car (`multipart/form-data`, optional image field named `image`)
- `DELETE /api/cars/:id` — delete a car

Uploaded images are limited to 5 MB and served from `/uploads`.

## Project layout

- `backend/` — Express API, Mongoose model, MongoDB connection, and uploaded images
- `frontend/` — React/Vite application and responsive styles

Keep actual `.env` files private; only the `.env.example` templates belong in source control.
