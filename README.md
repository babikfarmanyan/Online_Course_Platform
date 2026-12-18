# Online Course Platform REST API

This is a RESTful API backend for an Online Course Platform built using **Node.js**, **Express**, **Sequelize ORM**, **PostgreSQL**, and **Redis** (`ioredis`). The platform supports role-based access control (Admin, Instructor, Student), JWT access tokens with Redis-backed Refresh Token Rotation via `HttpOnly` cookies, interactive Swagger API documentation, course management, lesson structure, and enrollment tracking.

---

## Architecture Overview

The project is structured following a strict **Layered Architecture** (Separation of Concerns):

`Request` ➔ `Routes` ➔ `Middlewares` ➔ `Controllers` ➔ `Services` ➔ `Models` ➔ `Database / Redis`

* **Routes:** Define API endpoints and attach validation & authentication middlewares.
* **Middlewares:** Handle request authentication (JWT), authorization (Roles), cookie parsing, and payload validation (Joi).
* **Controllers:** Read request parameters/cookies, delegate execution to services, set secure cookies, and send HTTP responses.
* **Services:** Enforce business logic, perform DB operations via Sequelize, manage refresh token rotation in Redis, handle transactions, and throw custom `AppError` instances.
* **Models:** Define database tables, indexes, constraints, and entity relationships.
* **Docs:** Modular OpenAPI 3.0 YAML specifications served via Swagger UI.
* **Utils/Errors:** Centralized custom error handling (`AppError`), JWT & Refresh Token helpers, and standard response wrappers.

---

## Features & Highlights

* **Authentication & Refresh Token Rotation:** Secure registration, password hashing (`bcryptjs`), short-lived JWT access tokens, and 15-day refresh tokens stored in **Redis** (`ioredis`) with `jti` tracking and delivered via `HttpOnly` cookies.
* **Role-Based Access Control (RBAC):** Granular permissions for `admin`, `instructor`, and `student` roles.
* **Interactive API Documentation:** Modular YAML-based Swagger UI available at `/api-docs`.
* **Entities & Relationships:** Users, Courses, Lessons, and Enrollments with full association mapping.
* **Data Validation:** Joi schema validation middleware on incoming request bodies and parameters.
* **Transactions:** Database transactions applied for atomic operations (e.g., student enrollment and lesson creation).
* **Search & Pagination:** Course filtering/searching by title, category, or level, alongside paginated listing endpoints.
* **Centralized Error Handling:** Global error handler catching Sequelize constraints, JWT errors, and operational application errors.

---

## Project Structure

```text
online-course-platform/
│
├── src/
│   ├── config/          # PostgreSQL, Redis (ioredis) & env configuration
│   ├── constants/       # User roles & error constants
│   ├── controllers/     # Request/response & cookie handlers
│   ├── docs/            # Modular Swagger YAML specs & swagger.js setup
│   ├── middlewares/     # Auth, role check, error handler, validation
│   ├── models/          # Sequelize models & associations index
│   ├── routes/          # Express route definitions
│   ├── services/        # Business logic, DB queries & Redis token management
│   ├── utils/           # JWT/Refresh helpers, AppError, asyncHandler
│   ├── validations/     # Joi validation schemas
│   ├── app.js           # Express app setup, Swagger UI & route mounting
│   ├── seed.js          # Database seeder script
│   └── server.js        # Concurrent DB/Redis initialization & server start
│
├── .env.example         # Environment variables template
├── .gitignore           # Git ignore rules
├── package.json         # Dependencies & scripts
└── README.md            # Project documentation
```

---

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd online-course-platform
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Update the `.env` values with your local PostgreSQL credentials, Redis URL, and JWT secrets (`JWT_SECRET`, `JWT_REFRESH_SECRET`). Make sure both **PostgreSQL** and **Redis** servers are running locally.

4. **Seed the Database:**
   Populate the database with initial dummy data (Admin, Instructor, Student, Course, Lessons):
   ```bash
   npm run seed
   ```

5. **Start the Development Server:**
   ```bash
   npm run dev
   ```

6. **Explore API Documentation (Swagger UI):**
   Open your browser and navigate to:
   ```text
   http://localhost:3001/api-docs
   ```

---

## API Endpoints Summary

### Auth
* `POST /api/auth/register` - Register a new user (default role: student), return access token & set `refresh_token` cookie
* `POST /api/auth/login` - Authenticate user, return access token & set `refresh_token` cookie
* `POST /api/auth/refresh` - Rotate `refresh_token` cookie via Redis and issue a new access token
* `POST /api/auth/logout` - Revoke refresh token from Redis and clear `refresh_token` cookie
* `GET /api/auth/me` - Get current authenticated user profile

### Users (Admin Only)
* `GET /api/users` - List all users (supports `?page=`, `?limit=`, `?role=`)
* `GET /api/users/:id` - Get user details with courses/enrollments
* `PATCH /api/users/:id/role` - Update user role (`admin`, `instructor`, `student`)
* `DELETE /api/users/:id` - Delete user account

### Courses
* `GET /api/courses` - List published courses (supports `?category=`, `?level=`, `?search=`)
* `GET /api/courses/my` - List instructor's own courses
* `GET /api/courses/:id` - Get detailed course information with lessons
* `POST /api/courses` - Create a course (Instructor/Admin)
* `PUT /api/courses/:id` - Update course (Owner/Admin)
* `DELETE /api/courses/:id` - Delete course (Owner/Admin)
* `GET /api/courses/:id/students` - Get enrolled students (Owner/Admin)

### Lessons
* `GET /api/courses/:courseId/lessons` - List lessons of a course (Enrolled/Owner/Admin)
* `POST /api/courses/:courseId/lessons` - Add a lesson to a course (Owner/Admin)
* `GET /api/lessons/:id` - Get single lesson details
* `PUT /api/lessons/:id` - Update lesson (Owner/Admin)
* `DELETE /api/lessons/:id` - Delete lesson (Owner/Admin)

### Enrollments
* `POST /api/enrollments` - Enroll in a course (Student)
* `GET /api/enrollments/me` - Get current student's enrollments
* `PATCH /api/enrollments/:id/progress` - Update course completion progress (0-100%)
* `DELETE /api/enrollments/:id` - Cancel enrollment
* `GET /api/enrollments` - List all enrollments (Admin, paginated)

---

## Critical Architecture Question

### Why is `sequelize.sync({ force: true })` dangerous?

Executing `sequelize.sync({ force: true })` issues a `DROP TABLE IF EXISTS` query for every model before recreating the table structures.

If executed in a production or populated development/testing environment, **it wipes out all existing table records and data permanently**.

In real-world applications, schema modifications should always be managed using database migrations (`sequelize-cli`) or soft schema updates like `sequelize.sync({ alter: true })` in development only.