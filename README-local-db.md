# Local PostgreSQL with Docker

This project is configured to run PostgreSQL locally in Docker and connect to it with Payload.

## Start the database

```bash
docker compose up -d postgres
```

## Stop the database

```bash
docker compose down
```

## Connection details

- Host: localhost
- Port: 5432
- Database: perfume
- User: perfume
- Password: perfume

## App env values

These are already set in `.env.local`:

```env
DATABASE_URL=postgresql://perfume:perfume@localhost:5432/perfume
PAYLOAD_SECRET=local-dev-secret-change-me
```

If you want to use a different secret, change the value in `.env.local` before starting the app.
