# API

All routes are prefixed with `/api`; successful responses use `{success,message,data,meta?}`. Auth uses `Authorization: Bearer <token>`.

Public/auth: `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `GET /awards`.

User: `POST /nominations`, `GET /nominations/me`.

Admin: `GET /admin/dashboard`, `GET /admin/nominations`, `GET /admin/nominations/:id`, `PATCH /admin/nominations/:id/status`, CRUD `/admin/awards`, `GET /admin/users`, `GET /admin/users/:id`.
