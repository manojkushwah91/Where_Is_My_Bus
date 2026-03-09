# Where Is My Bus

Simple full‑stack demo that shows a moving bus on a map.

Frontend: **React + Vite + TypeScript + Tailwind + React‑Leaflet**  
Backend: **Java 17 + Spring Boot 3 + H2 + Spring Data JPA**

---

## Prerequisites

- **Node.js** (v18+ recommended)
- **npm**
- **Java 17+**
- **Maven** (for `mvn spring-boot:run`)

---

## Backend (Spring Boot)

Location: `backend/`

### Run backend

```bash
cd backend
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`.

### Main endpoints

- **GET** `/api/buses`  
  Returns all buses from the H2 database.

- **GET** `/api/bus/{id}/location`  
  Returns the latest location for a bus.  
  Response shape:

  ```json
  {
    "latitude": 40.715,
    "longitude": -74.0075,
    "timestamp": "2026-03-09T12:34:56.789"
  }
  ```

- **POST** `/api/location/update`  
  Manually create/update a location for a bus:

  ```json
  {
    "busId": 1,
    "latitude": 40.72,
    "longitude": -74.01
  }
  ```

### Simulated bus movement

A simple scheduler runs every **5 seconds** and:

- Reads the latest location for each bus.
- Applies a tiny random shift to latitude/longitude.
- Saves a new `Location` record.

This makes the bus marker appear to move on the map without any external input.

H2 is in‑memory by default, so data resets on backend restart.

### Auth & tickets

- **POST** `/api/auth/register`  
  Body: `{ "name", "email", "password" }`  
  Creates a user, hashes the password with BCrypt, and returns an auth payload:

  ```json
  {
    "token": "jwt-token-here",
    "userId": 1,
    "name": "Alice",
    "email": "alice@example.com"
  }
  ```

- **POST** `/api/auth/login`  
  Body: `{ "email", "password" }`  
  Validates credentials and returns the same auth payload with a simple JWT token.

- **POST** `/api/tickets/book`  
  Auth required (`Authorization: Bearer <token>`).  
  Body:

  ```json
  {
    "busId": 1,
    "seatNumber": "A1",
    "price": 2.5
  }
  ```

  Returns the created ticket.

- **GET** `/api/tickets/my`  
  Auth required. Returns tickets for the logged‑in user.

- **GET** `/api/tickets/{id}`  
  Auth required. Returns a single ticket if it belongs to the user.

- **POST** `/api/tickets/{id}/pay`  
  Auth required. Simple fake payment that marks the ticket as `PAID`.

---

## Frontend (React + Vite)

Location: project root (`D:\project`).

### Install dependencies

```bash
npm install
```

### Run frontend

```bash
npm run dev
```

By default Vite runs at `http://localhost:5173`.

### Auth & ticket flow

1. Open the app and click **Register** to create an account.
2. On success, you are logged in and a JWT token is stored in `localStorage`.
3. Use **Login** next time to get a new token.
4. Go to a bus tracking page and click **Book Ticket**.
5. Fill in seat number and price, then book the ticket.
6. Open **My Tickets** to see all your tickets and click **Pay** to simulate payment.

---

## How the pieces connect

- The React app uses `axios` in `src/services/busApi.ts`.
- `useBusTracking` hook (`src/hooks/useBusTracking.ts`) calls:
  - `getBusById` once to get bus details (from mock data for now).
  - `getBusLocation` every **5 seconds**, which calls:
    - `GET http://localhost:8080/api/bus/{id}/location`
- The `MapView` component (`src/components/MapView.tsx`) reads `bus.currentLocation` and shows it on a Leaflet map.

To see everything working:

1. Start **backend** (`mvn spring-boot:run` in `backend/`).
2. Start **frontend** (`npm run dev` in project root).
3. Open `http://localhost:5173`, pick a bus (e.g. ID `1`) and open its tracking page.
4. Optionally register/login to unlock ticket booking and My Tickets pages.
5. Watch the marker move roughly every 5 seconds as the backend simulation runs.

---

## Notes

- Frontend still uses mock data for bus list/details; only **live location** comes from the backend.
- CORS is enabled in the backend controller for `http://localhost:5173`.
- If `mvn` is not recognized, install Maven or use your IDE’s Spring Boot run configuration.

