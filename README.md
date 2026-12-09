# OCAI Awards 2026 – Nomination & Management System

MERN nomination platform with JWT authentication, role-based administration, protected nomination workflows, atomic OCAI-2026 identifiers, and server-side business-rule enforcement.

## Run

1. Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017`.
2. `npm run install:all`
3. `npm run seed`
4. `npm run dev`

Frontend: http://localhost:5173 · API: http://localhost:5000. Run tests with `npm test`.

Demo admin: `admin@ocai-demo.com` / `Admin@12345`; demo users: `user1@ocai-demo.com` through `user5@ocai-demo.com` / `User@12345`.

Business rules include two distinct categories per user, duplicate prevention, minor guardian requirements, active-award enforcement, and administrator-only status review. See [API documentation](docs/API.md) and [database schema](docs/database-schema.md).
