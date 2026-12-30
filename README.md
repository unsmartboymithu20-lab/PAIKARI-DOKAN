# Paikari Dokan
Starter public web app for wholesale food distribution.

## Render
- Runtime: Node
- Build command: npm install
- Start command: npm start
- Health check: /api/health
- Set DATABASE_URL to the Render PostgreSQL **Internal Database URL**.
- Run db/schema.sql once in the database query console.

The public landing page can load without a database, but product APIs require DATABASE_URL.
