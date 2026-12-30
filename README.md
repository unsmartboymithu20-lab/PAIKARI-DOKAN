# PAIKARI DOKAN

## Render environment variables
- DATABASE_URL: Render PostgreSQL Internal Database URL
- NODE_ENV: production
- ADMIN_USERNAME: admin (or your preferred admin email)
- ADMIN_PASSWORD: choose a strong password (8+ characters)
- SESSION_SECRET: a long random secret string

The app creates its tables on startup. New shop registrations remain pending until approved by an administrator. Roles: admin, employee, delivery, customer.
