# ThreadStock

A MERN full-stack app for managing a personal clothing inventory. Users sign up, log in, manage their own items, filter and view details, and keep a favourites list.

**Stack:** MongoDB + Mongoose, Node/Express (JWT auth), React (Vite), Material UI, TanStack React Query.

## Features
- Sign up and log in (JWT); protected routes; header changes when logged in
- Add, edit, view and delete clothing items (per-user data)
- Filter items by category (`GET /api/clothes?category=tops`)
- Item details page (`/clothes/:id`)
- Favourites list stored in the database, shown on its own page, held in React Context

## Setup
1. Install and start MongoDB locally (`brew services start mongodb-community`).
2. API:
   ```bash
   cd threadstock-api
   npm install
   ```
   Create `threadstock-api/.env`:
   ```
   PORT=8080
   MONGO_DB=mongodb://127.0.0.1:27017/threadstock
   SECRET=<any long random string>
   ```
   ```bash
   npm run dev
   ```
3. React app:
   ```bash
   cd threadstock-react
   npm install
   npm run dev
   ```
   Open the URL Vite prints (usually http://localhost:5173).

## API
All `/api/clothes` routes need the header `Authorization: BEARER <token>`.

| Method | Path | Description |
|---|---|---|
| POST | `/api/users?action=register` | Register `{ username, password }` |
| POST | `/api/users` | Log in, returns a JWT |
| GET | `/api/clothes` | List the user's items; optional `?category=` and `?status=` |
| GET | `/api/clothes/:id` | Get one item |
| POST | `/api/clothes` | Create an item |
| PUT | `/api/clothes/:id` | Update an item |
| DELETE | `/api/clothes/:id` | Delete an item (also removed from favourites) |
| GET | `/api/clothes/list` | Get the user's favourites |
| POST | `/api/clothes/list` | Add `{ itemId }` to favourites |
| PUT | `/api/clothes/list` | Replace favourites with `{ itemIds: [...] }` |
| DELETE | `/api/clothes/list/:id` | Remove one item from favourites |

## Data models
- **User:** `username` (unique), hashed `password`, `favourites` (references to ClothingItem)
- **ClothingItem:** `name`, `brand`, `size`, `category`, `condition`, `status`, `imageUrl`, `userId` (reference to User), timestamps

Validation: required fields, enums for category / condition / status, and a custom validator that checks `size` against the category (letter sizes for tops and outerwear, EU 35-50 for footwear, waist 26-40 for bottoms).

## Rubric mapping
- **Frontend:** Material UI layout, navigation menu, details page, favourites page with React Context
- **Backend:** CRUD, `GET /:id`, category filter, favourites list endpoints
- **Database:** Mongoose models linked by references, custom validators, favourites on the user
- **Integration:** JWT auth, protected routes, all data fetched with React Query (`useQuery` / `useMutation`)