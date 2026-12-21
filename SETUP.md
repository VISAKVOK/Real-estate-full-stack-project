# EstateValue setup and troubleshooting

## Environment files

Root `.env` configures MySQL container credentials. `backend/.env` configures Laravel and must use `DB_HOST=mysql`, never localhost. `.env.local` configures browser-visible frontend URLs. Container and Laravel database credentials must match.

## Clean first installation

```powershell
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
Copy-Item .env.local.example .env.local
docker compose up -d --build
docker compose exec backend composer install
docker compose exec backend php artisan key:generate
docker compose exec backend php artisan migrate --seed
docker compose exec backend php artisan storage:link
npm install
npm run dev
```

Apache serves `/var/www/html/public`; do not run `php artisan serve`.

## Upload permissions

The container entrypoint creates Laravel runtime directories, assigns them to `www-data`, and uses `775` for directories and `664` for files. It never uses `777`. PHP limits uploads to 20 MB per file and 100 MB per request.

## Common issues

- Docker pipe missing: start Docker Desktop and wait for the Linux engine.
- Database not ready: run `docker compose ps`; MySQL must be healthy.
- `SQLSTATE[HY000]`: confirm Laravel uses host `mysql` and port `3306` internally.
- CSRF 419: use `localhost` for both apps and confirm credentialed requests.
- Images return 404: run `docker compose exec backend php artisan storage:link`.
- `migrate:fresh --seed` is destructive; use it only for disposable local data.
- Preserve MySQL data with `docker compose down`, not `docker compose down -v`.

