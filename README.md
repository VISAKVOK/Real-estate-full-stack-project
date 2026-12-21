# EstateValue

EstateValue is a full-stack Cambodian real-estate discovery and transparent property-valuation platform. The Next.js 16 frontend runs on Windows at `http://localhost:3000`; Laravel 12, Apache, MySQL 8.4, and phpMyAdmin run in Docker.

## Stack

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4
- TanStack Query, Axios, React Hook Form, Zod, Lucide, Recharts, Motion, Sonner
- Laravel 12, Sanctum, Eloquent, Form Requests, API Resources, policies
- PHP 8.4 + Apache, MySQL 8.4, phpMyAdmin, Docker Compose

## Structure

```text
.
├── src/                  # existing Next.js frontend (kept in place)
├── public/
├── backend/              # Laravel REST API
├── docker/php/           # PHP image, entrypoint and php.ini
├── docker/apache/        # Apache virtual host
├── compose.yaml
├── API_DOCUMENTATION.md
├── DATABASE_ERD.md
├── ESTIMATION_LOGIC.md
└── SETUP.md
```

## First-time setup (Windows PowerShell)

Prerequisites: Docker Desktop with the Linux engine running, Node.js 20+, and npm. PHP, Composer, Apache, MySQL, and XAMPP are **not** required on the host.

```powershell
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
Copy-Item .env.local.example .env.local
docker compose up -d --build
docker compose exec backend composer install
docker compose exec backend php artisan key:generate
docker compose exec backend php artisan migrate
docker compose exec backend php artisan db:seed
docker compose exec backend php artisan storage:link
npm install
npm run dev
```

Open:

- Frontend: http://localhost:3000
- REST API: http://localhost:8000/api/v1
- phpMyAdmin: http://localhost:8080
- MySQL from the host: `127.0.0.1:3308`

Never run `key:generate` repeatedly on an existing installation. Compose does not run migrations automatically and `docker compose down` does not delete the database volume.

## Development accounts

These exist only after running the demonstration seeder:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@estatevalue.test` | `Password123!` |
| User | `user@estatevalue.test` | `Password123!` |

Do not run the demonstration seeder in production.

## Useful commands

```powershell
docker compose up -d --build
docker compose exec backend composer install
docker compose exec backend php artisan migrate
docker compose exec backend php artisan db:seed
docker compose exec backend php artisan storage:link
docker compose exec backend php artisan route:list
docker compose exec backend php artisan test
docker compose logs -f backend
docker compose down

npm run dev
npm run lint
npm run build
```

## Authentication

Sanctum uses first-party, cookie-based SPA authentication. Axios sends credentials and first obtains `/sanctum/csrf-cookie`. No auth token is stored in `localStorage`. Local defaults allow `http://localhost:3000`; update `FRONTEND_URL`, `SANCTUM_STATEFUL_DOMAINS`, CORS, and secure-cookie settings together for production.

## Valuation summary

The backend finds same-purpose, same-location, same-type listings within a size band, removes unrelated data by query constraints, and uses the median comparable price per square metre when enough data exists. Otherwise, it uses a seeded location/type base rate. Condition, age, road access, amenities, and the property-type multiplier are applied explicitly. The saved result contains immutable input and calculation snapshots. See [ESTIMATION_LOGIC.md](ESTIMATION_LOGIC.md).

## Testing

```powershell
npm run lint
npm run build
docker compose exec backend php artisan test
```

The backend feature suite covers home/property JSON, filtering, registration/login/logout, ownership, favorites, estimation persistence, and admin authorization. See [SETUP.md](SETUP.md) for troubleshooting and [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for endpoints.
