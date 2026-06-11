# Backend API

Express, Prisma, PostgreSQL, JWT, Zod, Socket.IO, and Zego token generation for the video call app.

## What It Includes

- Authentication with JWT
- User listing for authenticated users
- Avatar upload during registration
- Call log creation, status updates, and history lookup
- Zego cloud token generation
- Socket.IO room join and leave support
- Static file serving for uploaded avatars

## Requirements

- Node.js 20+
- PostgreSQL
- Docker, if you want to start the local database with `docker compose`

## Setup

1. Copy `.env.example` to `.env` and fill in the required values.
2. Start PostgreSQL:

```bash
docker compose up -d
```

3. Install dependencies:

```bash
npm install
```

4. Generate the Prisma client and apply migrations:

```bash
npm run prisma:generate
npm run prisma:migrate
```

5. Start the development server:

```bash
npm run dev
```

## Environment Variables

The runtime expects these variables:

- `PORT`
- `NODE_ENV`
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `ZEGO_APP_ID`
- `ZEGO_SERVER_SECRET`
- `ZEGO_TOKEN_EXPIRE_SECONDS`

## Scripts

- `npm run dev` - start the API in watch mode
- `npm run build` - compile TypeScript into `dist`
- `npm run start` - run the compiled server
- `npm run test` - build and run the health check test
- `npm run test:watch` - run the test file in watch mode
- `npm run prisma:generate` - generate the Prisma client
- `npm run prisma:migrate` - run Prisma migrations locally
- `npm run prisma:push` - sync the Prisma schema without migrations

## Base URLs

- API root: `GET /`
- Health check: `GET /api/v1/health`

## API Routes

### Auth

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`

### Users

- `GET /api/v1/users`

### Zego

- `POST /api/v1/zego/token`

### Call Logs

- `POST /api/v1/call-logs`
- `PATCH /api/v1/call-logs/:id/status`
- `GET /api/v1/call-logs`

## Auth Notes

Protected routes require a JWT in the `Authorization` header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Request Bodies

### Register

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "password123"
}
```

You can also send `multipart/form-data` with an optional `avatar` file. Uploaded avatars are saved in `uploads/avatars` and served from `/uploads`.

### Login

```json
{
  "email": "jane@example.com",
  "password": "password123"
}
```

### Zego Token

```json
{
  "roomId": "550e8400-e29b-41d4-a716-446655440000"
}
```

`roomId` is optional.

### Create Call Log

```json
{
  "calleeId": "user-id-here",
  "zegoRoomId": "room-123",
  "callType": "VIDEO"
}
```

`callType` accepts `AUDIO` or `VIDEO`. The authenticated user is treated as the caller.

### Update Call Status

```json
{
  "status": "ENDED"
}
```

Allowed statuses are `IN_PROGRESS`, `ENDED`, `DECLINED`, `CANCELLED`, `MISSED`, and `FAILED`.

## Socket.IO

Socket.IO is initialized on the same HTTP server and requires the same JWT used for REST requests.

### Connect

```ts
import { io } from "socket.io-client";

const socket = io("http://localhost:5000", {
  auth: {
    token: "YOUR_JWT_TOKEN",
  },
});
```

You can also send the token through the `Authorization` header as `Bearer YOUR_JWT_TOKEN`.

### Events

- `socket:connected`
- `room:join`
- `room:leave`
- `room:joined`
- `room:left`

On connect, the server automatically joins a personal room named `user:<userId>`.

### Join a Room

```ts
socket.emit("room:join", { id: "order-123" }, (response) => {
  console.log(response);
});
```

## Uploads

Static uploads are served from `/uploads`.

The avatar upload middleware stores files under `uploads/avatars`.
