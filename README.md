# Zomato Microservices Backend

Event-driven food delivery backend built with Node.js, Express, PostgreSQL, MongoDB, and RabbitMQ.

## Architecture

| Service | Port | Data Store | RabbitMQ Role |
|---|---|---|---|
| `api-gateway` | `4000` | — | — |
| `services/user-order-service` | `5001` | PostgreSQL (`users`, `orders`) | Publishes `order.created`, `order.cancelled` to `zomato_order_events` |
| `services/restaurant-service` | `5002` | MongoDB (`Restaurant`, `Food`) | Consumes `restaurant_order_events` |
| `services/delivery-service` | `5003` | PostgreSQL (`deliveries`) | Consumes `delivery_order_events` |

## Prerequisites

- Node.js 18+
- PostgreSQL (for `user-order-service` and `delivery-service`)
- MongoDB (for `restaurant-service`)
- RabbitMQ (for the `zomato_order_events` fanout exchange)

You can run the backing infrastructure with Docker:

```bash
docker compose up -d
```

## Environment Setup

Copy each `.env.example` file to `.env` and update values for your environment:

- `api-gateway/.env.example` -> `api-gateway/.env`
- `services/user-order-service/.env.example` -> `services/user-order-service/.env`
- `services/restaurant-service/.env.example` -> `services/restaurant-service/.env`
- `services/delivery-service/.env.example` -> `services/delivery-service/.env`

## Installation & Running

Install dependencies in each service:

```bash
npm --prefix api-gateway install
npm --prefix services/user-order-service install
npm --prefix services/restaurant-service install
npm --prefix services/delivery-service install
```

Start each service in its own terminal:

```bash
npm --prefix services/user-order-service start
npm --prefix services/restaurant-service start
npm --prefix services/delivery-service start
npm --prefix api-gateway start
```

## API Endpoints

### API Gateway (`http://localhost:4000`)

- `GET /health`
- `/api/auth/*` -> proxied to `USER_ORDER_SERVICE_URL`
- `/api/orders/*` -> proxied to `USER_ORDER_SERVICE_URL`
- `/api/restaurants/*` -> proxied to `RESTAURANT_SERVICE_URL`

### User & Order Service (`http://localhost:5001`)

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/orders` (Bearer JWT)
- `GET /api/orders` (Bearer JWT)
- `GET /api/orders/:id` (Bearer JWT)
- `PATCH /api/orders/:id/cancel` (Bearer JWT)

### Restaurant Service (`http://localhost:5002`)

- `GET /health`
- `POST /api/restaurants`
- `GET /api/restaurants`
- `GET /api/restaurants/:id`
- `POST /api/restaurants/:restaurantId/foods`
- `GET /api/restaurants/:restaurantId/foods`

### Delivery Service (`http://localhost:5003`)

- `GET /health`
- `POST /api/deliveries/:orderId/assign`
- `GET /api/deliveries`
- `GET /api/deliveries/:orderId`
- `PATCH /api/deliveries/:orderId/status` (`PENDING`, `ASSIGNED`, `PICKED_UP`, `IN_TRANSIT`, `DELIVERED`, `CANCELLED`)
