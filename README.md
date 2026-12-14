# Hotel Booking System

A hotel booking backend built with a microservices architecture. A Go API gateway handles authentication and forwards requests to Node.js (TypeScript) services.

## Features

- User registration, login and logout with JWT stored in an HttpOnly cookie
- API gateway with reverse proxy, rate limiting, CORS and request logging
- Hotel and room category management (single and double rooms)
- Automatic room inventory creation with a daily cron job
- Booking with a Redis lock and a database transaction for confirmation
- Hotel reviews that update the hotel's rating
- Email notifications through a BullMQ queue

## Architecture

```mermaid
flowchart LR
    C[Client] --> G[API Gateway and Auth<br/>Go]
    G -->|/hotel| H[Hotel Service :3001]
    G -->|/book| B[Booking Service :4000]
    G -->|/review| R[Review Service :4001]
    R -->|update rating| H
    B -->|email job| Q[(Redis Queue)]
    Q --> N[Notification Service :4002]
```

## Tech Stack

| Area | Technology |
|---|---|
| Gateway and auth | Go, net/http, GORM, JWT, bcrypt |
| Services | Node.js, TypeScript, Express 5, Zod |
| Database | PostgreSQL, Prisma 7 |
| Queue and locking | Redis, BullMQ |
| Email | Nodemailer, Handlebars |

## Project Structure

```
Hotel-Booking-System/
├── Auth-go-service/   # API gateway and authentication
├── hotel_service/     # Hotels, room categories, rooms
├── booking_service/   # Bookings
├── review_service/    # Reviews and ratings
└── notification/      # Email worker
```

## Getting Started

### Prerequisites

- Go 1.27.3 or later
- Node.js 22 or later
- PostgreSQL
- Redis running on `127.0.0.1:6379`

### 1. Clone the repository

```bash
git clone https://github.com/Shahadat774/Hotel-Booking-System.git
cd Hotel-Booking-System
```

### 2. Create the databases

```sql
CREATE DATABASE auth_db;
CREATE DATABASE hotel_db;
CREATE DATABASE booking_db;
CREATE DATABASE review_db;
```

### 3. Add environment files

Create a `.env` file inside each service folder. Replace `USER` and `PASSWORD` with your own values.

**Auth-go-service/.env**

```env
PORT=8080
DB_URL=postgresql://USER:PASSWORD@localhost:5432/auth_db
JWT_SECRET=use_a_long_random_string
FRONTEND_URL=http://localhost:5173
```

**hotel_service/.env**

```env
PORT=3001
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/hotel_db
```

**booking_service/.env**

```env
PORT=4000
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/booking_db
```

**review_service/.env**

```env
PORT=4001
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/review_db
REVIEW_API=http://localhost:3001/hotel
```

**notification/.env**

```env
PORT=4002
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=your_email@gmail.com
```

### 4. Install and set up the database tables

**Hotel service**

```bash
cd hotel_service
npm install
cd src
cp ../.env .env
npx prisma generate --config prisma7.config.ts
npx prisma migrate deploy --config prisma7.config.ts
cd ../..
```

**Review service**

```bash
cd review_service
npm install
cd src
cp ../.env .env
npx prisma generate --config prisma7.config.ts
npx prisma migrate deploy --config prisma7.config.ts
cd ../..
```

**Booking service**

```bash
cd booking_service
npm install
cd src
cp ../.env .env
npx prisma generate
npx prisma migrate deploy
cd ../..
```

**Notification service**

```bash
cd notification
npm install
cd ..
```

The auth service creates its `users` table automatically on startup.

### 5. Run the services

Open a separate terminal for each one.

```bash
cd Auth-go-service && go run .
cd hotel_service && npm run dev
cd booking_service && npm run dev
cd review_service && npm run dev
cd notification && npm run dev
```

## API Endpoints

Base URL: `http://localhost:8080`

### Authentication

| Method | Endpoint | Description | Login required |
|---|---|---|---|
| POST | `/register` | Create an account | No |
| POST | `/login` | Log in and receive the cookie | No |
| POST | `/logout` | Clear the cookie | No |
| GET | `/profile` | Get the current user | Yes |

### Hotels and rooms

| Method | Endpoint | Body | Description |
|---|---|---|---|
| POST | `/hotel/hotel` | `name`, `description`, `address` | Add a hotel |
| POST | `/hotel/roomcat` | `hotel_id`, `room_type`, `price`, `totalrooms` | Add a room category |
| GET | `/hotel/room` | `hotel_id`, `room_type`, `DOA` (date) | Find rooms for a date |
| POST | `/hotel/rating` | `id`, `rating` | Set a hotel's rating |
| POST | `/hotel/ratingnumber` | `id`, `ratingnumber` | Set a hotel's rating count |
| PUT | `/hotel/booking` | `room_id`, `booking_id` | Assign a booking to a room |

### Bookings and reviews

| Method | Endpoint | Body | Description |
|---|---|---|---|
| POST | `/book/` | `userid`, `hotelid`, `bookingAmount`, `status` | Create a pending booking |
| PUT | `/book/{bookingId}` | none | Confirm a booking |
| POST | `/review/review` | `userid`, `hotelid`, `rating` (1 to 5), `comment` (optional) | Add a review |

All `/hotel`, `/book` and `/review` routes require login.

### Example

```bash
curl -X POST http://localhost:8080/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"secret123"}'

curl -X POST http://localhost:8080/login -c cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret123"}'

curl http://localhost:8080/profile -b cookies.txt
```

## Notes and Known Limitations

- The gateway allows 5 requests per minute per IP address.
- Rooms are generated at midnight (Asia/Dhaka), so room search is empty until the job first runs.

## Author

[Shahadat774](https://github.com/Shahadat774)
