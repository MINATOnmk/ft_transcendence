_This project has been created as part of the 42 curriculum by mboulagh, mgarouj, zbouchra, ynoujoum, oaitlhaj._

# ClinicFlow

## Description

**ClinicFlow** is a web platform for booking medical appointments and managing clinics.
Patients find a doctor and book a free slot online. Clinic staff (admins, receptionists and doctors)
manage schedules, appointments, results and team chat in one place.

The goal of the project is to build a complete, real-world web application with a frontend, a backend
and a database. It runs with a single command in Docker and is served over HTTPS.

### Key features

- **Accounts and security:** email/password sign-up and login (argon2 hashed and salted passwords),
  Google OAuth 2.0, optional two-factor authentication (TOTP), and password reset by email.
- **Five roles**, each with its own dashboard: Super User, Clinic Admin, Receptionist, Doctor and Patient.
- **Clinics as organizations:** a Clinic Admin creates and manages a clinic, its specialties,
  working hours and staff.
- **Doctor search:** patients search by name, specialty and city, with filters, sorting and pagination.
- **Booking:** patients see a doctor's free slots and book or cancel an appointment.
- **Real-time staff chat** with online status and pinned contacts (favorites).
- **Medical results:** doctors write the result of a visit and attach files; patients read them.
- **File uploads:** result attachments and avatars are uploaded with type and size checks, previewed,
  and can be deleted; only allowed users can open them.
- **Public API:** a documented REST API secured by an API key and rate limited.
- **Profiles:** every user has a profile page and can edit their information and upload an avatar.
- **Dashboards** with statistics and charts for admins.
- **Contact page:** future clinic admins request an account and anyone can report a bug; Super Users
  handle these messages in an Inbox.
- **Privacy Policy** and **Terms of Service** pages, linked from the footer.

## Instructions

### Prerequisites

- Docker Engine and Docker Compose v2
- GNU Make
- A recent Google Chrome (the target browser)
- Google OAuth credentials (only needed for "Sign in with Google")
- An SMTP account (only needed for password-reset emails)

### Setup and run

1. Clone the repository and enter it:
    ```bash
    git clone <repository-url> ft_transcendence
    cd ft_transcendence
    ```
2. Create your environment file from the example and fill in the values:

    ```bash
    cp .env.example .env
    ```

    | Group            | Variables                                                                                       |
    | ---------------- | ----------------------------------------------------------------------------------------------- |
    | Database         | `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`                                             |
    | Backend          | `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_NAME`, `PORT` |
    | Auth             | `JWT_SECRET`                                                                                    |
    | Public API       | `PUBLIC_API_KEY` (the key clients send in the `x-api-key` header)                               |
    | Google OAuth     | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`, `FRONTEND_URL`               |
    | Email            | `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS`, `MAIL_FROM`                                 |
    | Storage          | `DATA_PATH` (host folder for the PostgreSQL data, default `~/data/postgres`)                    |
    | Tests (optional) | `TEST_*` variables, only used by the test database profile                                      |

    `.env` is ignored by Git. Never commit it.

3. Build and start everything with one command:
    ```bash
    make
    ```
4. Open **https://localhost:5666** in Chrome. The certificate is self-signed, so accept the browser warning
   the first time.

### Services and URLs

| URL                             | Service                                  |
| ------------------------------- | ---------------------------------------- |
| https://localhost:5666          | Web application (Nginx → React frontend) |
| https://localhost:5666/api      | REST API (Nginx → NestJS backend)        |
| https://localhost:5666/api/docs | Public API documentation (Swagger UI)    |
| http://localhost:8080           | Adminer, database admin for development  |

### Useful commands

| Command            | What it does                                                  |
| ------------------ | ------------------------------------------------------------- |
| `make` / `make up` | Build and start all containers                                |
| `make down`        | Stop the containers                                           |
| `make logs`        | Follow the container logs                                     |
| `make clean`       | Stop and remove containers, volumes and images                |
| `make fclean`      | `clean`, then delete the PostgreSQL data folder (`DATA_PATH`) |
| `make re`          | Full clean and rebuild                                        |

## Resources

### Documentation

- **Frontend:** [React](https://react.dev/), [React Router](https://reactrouter.com/),
  [Tailwind CSS](https://tailwindcss.com/docs), [Shadcn](https://ui.shadcn.com/),
  [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/)
- **Backend:** [NestJS](https://docs.nestjs.com/), [TypeORM](https://typeorm.io/),
  [class-validator](https://github.com/typestack/class-validator), [Passport.js](https://www.passportjs.org/)
- **Database:** [PostgreSQL](https://www.postgresql.org/docs/)
- **Real time:** [Socket.IO](https://socket.io/docs/v4/), [NestJS WebSocket gateways](https://docs.nestjs.com/websockets/gateways)
- **Infrastructure:** [Docker](https://docs.docker.com/), [Docker Compose](https://docs.docker.com/compose/),
  [Nginx](https://nginx.org/en/docs/)
- **Web platform:** [MDN Web Docs](https://developer.mozilla.org/) (HTTP, cookies, CORS, HTML forms, accessibility)

### Security and authentication

- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) (why we use argon2)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [JWT introduction](https://jwt.io/introduction) and [RFC 7519 (JSON Web Token)](https://datatracker.ietf.org/doc/html/rfc7519)
- [Google OAuth 2.0 for web server apps](https://developers.google.com/identity/protocols/oauth2/web-server)

### Articles and tutorials

- [NestJS Authentication tutorial](https://docs.nestjs.com/security/authentication) and [Authorization (roles)](https://docs.nestjs.com/security/authorization)
- [Socket.IO: Get started (chat tutorial)](https://socket.io/get-started/chat)
- [Docker Compose: Get started](https://docs.docker.com/compose/gettingstarted/)

### How AI was used

We used AI chat assistants as a helper for **debugging and for information only**. The application code was
written by the team; we did not paste AI-generated code into the project.

- **Debugging:** we pasted error messages and stack traces (backend errors, browser console warnings, Docker and
  build errors) into the chat to understand what they meant and where to look. We then found and fixed the
  problem ourselves in the code.
- **Information and learning:** we asked questions to understand concepts and library APIs, for example how
  NestJS guards and roles work, how TypeORM relations are declared, how JWT refresh tokens and HTTP-only
  cookies work, and how TOTP-based 2FA works.
- **Comparing options:** we asked about the pros and cons of technical choices (for example PostgreSQL vs.
  other databases, or WebSockets vs. polling) before deciding as a team.

Everything we learned from AI was checked against the official documentation, tested in the project, and
discussed with the team before we used it.

## Team Information

| Member   | Role(s)                                     | Responsibilities                                                                                                                                                                                                        |
| -------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| mgarouj  | Product Owner + Project Manager + Developer | Defines the product vision, prioritizes features and validates completed work. Organizes weekly meetings, tracks progress and deadlines, and keeps the team coordinated. Builds the patient side and the doctor search. |
| ynoujoum | Technical Lead + Developer                  | Makes architecture and tech-stack decisions, reviews pull requests and maintains code quality. Builds clinic and staff management, dashboards and layouts.                                                              |
| zbouchra | Developer                                   | Builds the booking system, booking results and the reception environment.                                                                                                                                               |
| oaitlhaj | Developer                                   | Builds authentication (JWT, Google OAuth, 2FA) and the Super User administration.                                                                                                                                       |
| mboulagh | Developer                                   | Builds the real-time chat and the doctor environment.                                                                                                                                                                   |

## Project Management

- **Work organization:** We hold a weekly team meeting to review progress and plan the next steps.
  Tasks are split by feature and by user role, so each member owns a clear part of the project.
- **Tools:** GitHub Pull Requests. Every change goes through a pull request with review.
  CI checks and Git hooks enforce branch naming and commit message rules
  (see [CONTRIBUTING.md](CONTRIBUTING.md)).
- **Communication:** We use Discord for day-to-day communication.

## Technical Stack

| Layer          | Technologies                                                                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend       | React 19, TypeScript, Vite, React Router, Tailwind CSS 4, Base UI, react-hook-form + Zod, Recharts, socket.io-client, Axios                       |
| Backend        | NestJS, TypeScript, TypeORM, Passport (JWT, Google OAuth 2.0), argon2, otplib (2FA), Socket.IO, Multer (uploads), Nodemailer, `@nestjs/throttler` |
| Database       | PostgreSQL 15                                                                                                                                     |
| Infrastructure | Docker Compose, Nginx (HTTPS reverse proxy), Adminer (DB admin in development)                                                                    |

**Why these choices:**

- **React + NestJS:** both use TypeScript, so the whole team works in one language. We chose NestJS
  mainly for its clear modular structure, and React for its reusable components and large ecosystem.
- **PostgreSQL:** the data is strongly relational (clinics, staff, slots, bookings, results), so a
  relational database with foreign keys and transactions is the natural fit.
- **TypeORM:** entities are TypeScript classes that match the NestJS style and keep the schema in code.
- **Nginx:** a single HTTPS entry point for the frontend, the REST API (`/api`) and WebSockets.

## Database Schema

![Database schema diagram](image.png)

PostgreSQL, managed with TypeORM. All primary keys are `uuid`, and every table has `created_at` / `updated_at` timestamps, you can see the db in [dbdiagram,io](https://dbdiagram.io/d/6aad72e86d586d617e6c2515).

## Features List

| Feature                    | Description                                                                                                                                                                                                                                                                                                                                                       | Team member(s)                                             |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Authentication             | Sign up, log in and log out with email and password (argon2 hashed and salted). JWT access and refresh tokens are stored in HTTP-only cookies, and users can reset a forgotten password by email                                                                                                                                                                  | oaitlhaj                                                   |
| Google OAuth               | Sign up and log in with a Google account; the backend handles the OAuth 2.0 callback and links it to the user                                                                                                                                                                                                                                                     | oaitlhaj                                                   |
| Two-factor authentication  | Users turn on 2FA with an authenticator app; after the password, a 6-digit code is required to log in                                                                                                                                                                                                                                                             | oaitlhaj                                                   |
| Super User admin           | View, create, edit and delete clinic admins and clinics, with platform statistics on the overview page                                                                                                                                                                                                                                                            | oaitlhaj                                                   |
| Role dashboards            | A separate dashboard for each role (Super User, Clinic Admin, Receptionist, Doctor, Patient), with its own screens, navigation and allowed actions                                                                                                                                                                                                                | ynoujoum                                                   |
| Clinic management          | The Clinic Admin creates, edits and deletes their clinic: name, description, logo, contact details, city, address, specialties and working hours                                                                                                                                                                                                                  | ynoujoum                                                   |
| Staff management           | The Clinic Admin adds and removes doctors and receptionists, and sets each staff member's working hours                                                                                                                                                                                                                                                           | ynoujoum                                                   |
| Schedules                  | Weekly and daily schedule views for doctors and reception, built from the clinic and staff working hours                                                                                                                                                                                                                                                          | ynoujoum                                                   |
| Doctor search              | Patients search doctors by name, specialty and city, sort the results (name A–Z or Z–A, city, newest) and move through pages                                                                                                                                                                                                                                      | mgarouj                                                    |
| Patient environment        | The patient dashboard: search doctors, view a doctor's profile, see upcoming and past appointments, and manage account settings                                                                                                                                                                                                                                   | mgarouj                                                    |
| Patient medical profile    | Patients fill in their medical record (blood type, allergies, medical history, chronic conditions, current medications, emergency notes), which their doctors can read                                                                                                                                                                                            | mgarouj                                                    |
| Booking                    | Patients see a doctor's free slots, book an appointment and cancel it; a slot can only have one active booking                                                                                                                                                                                                                                                    | zbouchra                                                   |
| File upload and management | Doctors upload result files (images and documents) with a progress bar; type and size are checked in the browser and on the server. Files are stored securely and only the patient and their clinic staff can open them; images and PDFs can be previewed, and uploaded files can be deleted                                                                      | zbouchra                                                   |
| Booking results            | After a completed appointment, the doctor writes one result for the booking: symptoms, diagnosis, treatment, prescription, recommendations, requested lab tests, and whether a follow-up is needed (with its date). The doctor can attach files such as lab reports or scans. The patient reads the result and downloads the files from their appointment history | zbouchra                                                   |
| Reception environment      | The receptionist dashboard: see the day's appointments, check patients in, mark no-shows and manage bookings for the clinic                                                                                                                                                                                                                                       | zbouchra                                                   |
| Real-time chat             | One-to-one staff chat over WebSockets, with online status, read state and pinned contacts                                                                                                                                                                                                                                                                         | mboulagh                                                   |
| Doctor environment         | The doctor dashboard: daily schedule, list of patients, access to each patient's medical profile, and writing results                                                                                                                                                                                                                                             | mboulagh                                                   |
| Profiles and avatars       | Every role has a profile page; users edit their information, change their email, and upload an avatar (a default avatar is shown if none)                                                                                                                                                                                                                         | ynoujoum, with each role's profile page built by its owner |
| Contact page and Inbox     | Public contact page to request a clinic admin account or report a problem; Super Users read, resolve and delete messages in an Inbox and create the account from a request                                                                                                                                                                                        | ynoujoum                                                   |
| Legal pages                | Privacy Policy and Terms of Service, linked from the footer and the sign-up form                                                                                                                                                                                                                                                                                  | ynoujoum                                                   |
| Public API                 | A REST API secured by an API key, with rate limiting and documentation, offering GET, POST, PUT and DELETE endpoints on the platform's data                                                                                                                                                                                                                       | oaitlhaj                                                   |

## Modules

| Module                                         | Type                      | Pts    | Team member(s)                                                            |
| ---------------------------------------------- | ------------------------- | ------ | ------------------------------------------------------------------------- |
| Framework for frontend and backend             | Major                     | 2      | All members                                                               |
| ORM                                            | Minor                     | 1      | All members                                                               |
| Support for additional browsers                | Minor                     | 1      | All members (testing)                                                     |
| Advanced search                                | Minor                     | 1      | mgarouj                                                                   |
| Standard user management and authentication    | Major                     | 2      | oaitlhaj (auth), ynoujoum (profile editing, avatars)                      |
| Advanced permissions system                    | Major                     | 2      | oaitlhaj (Super User CRUD, guards), ynoujoum (role routes and dashboards) |
| Organization system                            | Major                     | 2      | ynoujoum                                                                  |
| Custom-made design system                      | Minor                     | 1      | All members                                                               |
| 2FA                                            | Minor                     | 1      | oaitlhaj                                                                  |
| OAuth 2.0                                      | Minor                     | 1      | oaitlhaj                                                                  |
| User activity analytics and insights dashboard | Minor                     | 1      | ynoujoum                                                                  |
| Real-time features                             | Major                     | 2      | mboulagh                                                                  |
| Users interact with other users                | Major                     | 2      | mboulagh (chat, friends), ynoujoum and role owners (profiles)             |
| File upload and management                     | Minor                     | 1      | zbouchra                                                                  |
| Public API                                     | Major                     | 2      | oaitlhaj                                                                  |
| **Total**                                      | 7 Major × 2 + 8 Minor × 1 | **22** |                                                                           |

**Point calculation:** 7 Major modules × 2 = 14 points, plus 8 Minor modules × 1 = 8 points, for **22 points**.
The subject requires 14 points; anything above counts as a bonus, capped at 5 points. We claim 8 points more
than required on purpose, so that the project still reaches 14 + 5 if a module is not validated during the
evaluation.

**Why these modules:** a clinic platform depends on roles (permissions), clinics (organizations),
staff communication (chat and real-time updates), secure accounts (OAuth, 2FA), a good patient search,
safe handling of medical files (file upload), a view of how the clinic is used (activity analytics)
and access for outside tools (public API).
These modules come directly from the product's needs. Details for each module:

### Framework for frontend and backend (Major)

- **Why:** a framework on each side gives us structure, routing, validation and dependency injection
  instead of rebuilding them, so the team can focus on the product.
- **How:** React (with Vite and React Router) for the frontend and NestJS for the backend. The frontend
  talks to the backend through a REST API under `/api`, served behind Nginx.

### Real-time features (Major)

- **Why:** staff in the same clinic need to talk and know who is available right now, without refreshing.
- **How:** a Socket.IO gateway in NestJS. The socket is authenticated with the user's JWT, and each user
  joins a room for their clinic. Messages and online status are broadcast only to that
  clinic. A user who has several tabs open stays online until the last tab closes, and the client
  reconnects automatically after a lost connection.

### Advanced permissions system (Major)

- **Why:** a patient, a receptionist and a clinic admin must not see or do the same things, especially with
  medical data.
- **How:** five roles: Super User, Clinic Admin, Receptionist, Doctor and Patient. The backend checks the role
  on every request with `JwtAuthGuard` and `RolesGuard`. Super Users view, create, edit and delete users
  (CRUD). The frontend has protected routes and a different dashboard, menu and actions for each role.

### Organization system (Major)

- **Why:** the real world is organized by clinics: doctors and receptionists belong to one clinic.
- **How:** the clinic is the organization. A Clinic Admin creates, edits and deletes their clinic, adds and
  removes doctors and receptionists, and sets their working hours. Staff can only read and change data of
  their own clinic.

### Public API (Major)

- **Why:** outside tools (for example a clinic's own software) need to read and update data without using the web interface.
- **How:** a REST API under `/api` that only answers requests carrying a valid API key; requests without a
  valid key are rejected. Rate limiting (`@nestjs/throttler`) stops a client from sending too many requests.
  It offers 5 endpoints using GET, POST, PUT and DELETE, and every endpoint is documented with Swagger.
- **Authentication:** every request must send the key in the `x-api-key` header. The key is stored in `.env`
  (`PUBLIC_API_KEY`) and compared in constant time (`timingSafeEqual`). A missing or wrong key returns `401`.
- **Rate limiting:** 10 requests per minute per API key; above that the API returns `429 Too Many Requests`.
- **Documentation:** Swagger UI at **https://localhost:5666/api/docs** (use the _Authorize_ button to enter the key).
  It only lists the public API, not the internal routes of the web app.

| Method   | Endpoint                   | Description                            |
| -------- | -------------------------- | -------------------------------------- |
| `GET`    | `/api/public/doctors`      | List doctors                           |
| `GET`    | `/api/public/doctors/{id}` | Get one doctor by id                   |
| `POST`   | `/api/public/doctors`      | Register a new doctor in a clinic      |
| `PUT`    | `/api/public/doctors/{id}` | Update a doctor's fields               |
| `DELETE` | `/api/public/doctors/{id}` | Delete a doctor and their user account |

Example:

```bash
curl -k -H "x-api-key: $PUBLIC_API_KEY" https://localhost:5666/api/public/doctors
```

Responses only expose public doctor fields; emails, passwords and other account data are never returned.

### ORM (Minor)

- **Why:** writing SQL by hand for about twenty related tables is slow and error-prone.
- **How:** TypeORM entities define every table, relation and index in TypeScript. Repositories and the query
  builder are used for all database access.

### Custom-made design system (Minor)

- **Why:** five dashboards built by five people must look like one product.
- **How:** more than 10 reusable components in `frontend/src/components/custom-ui` (stat cards, schedule
  views, OTP input, avatars, title, navigation, footer, forms and more), built on base components in
  `frontend/src/components/ui`. One color palette (the ClinicFlow blue `#1a6cfe` with slate greys),
  one typography (Inter for text, Poppins for headings), and the same icon sets everywhere (lucide-react
  and react-icons).

### Advanced search (Minor)

- **Why:** finding the right doctor is the first thing a patient does.
- **How:** patients search doctors by name. **Filters:** specialty and city. **Sorting:** name A–Z, name
  Z–A, city, or newest. **Pagination:** results come page by page (page size up to 100), with a stable
  order between pages.

### 2FA (Minor)

- **Why:** medical data needs stronger protection than a password alone.
- **How:** users turn on 2FA by scanning a QR code with an authenticator app (TOTP). After the password
  step, a 6-digit code is required to log in.

### Users interact with other users (Major)

- **Why:** doctors, receptionists and clinic admins work together every day and need to contact each other.
- **How:** **Chat:** one-to-one messages between staff of the same clinic, with read state.
  **Profile:** each user has a profile page with their information. **Friends system:** users pin and
  unpin other users as favorite contacts, see their pinned list and see who is online.

### Standard user management and authentication (Major)

- **Why:** every role needs a secure account and a profile that patients and colleagues can trust.
- **How:** sign-up and login with email and password (argon2, hashed and salted), JWT access and refresh
  tokens in HTTP-only cookies. Users edit their profile and upload an avatar (a default avatar is shown
  if none), see other users' profile pages and online status, and pin other users as contacts.

### OAuth 2.0 (Minor)

- **Why:** patients can sign up in one click without creating a new password.
- **How:** sign-up and login with Google through Passport. The backend handles the OAuth 2.0 callback,
  creates or finds the user, and sets the same session cookies as a normal login.

### Support for additional browsers (Minor)

- **Why:** patients and clinic staff do not all use Chrome.
- **How:** all features were tested on Firefox and Edge in addition to Chrome, and fixed where needed.
  The UI and behavior are the same on all three, with no known browser-specific limitations.

### File upload and management (Minor)

- **Why:** doctors need to share lab reports, scans and other documents with their patients.
- **How:** uploads go through Multer in NestJS. Several file types are accepted (images and documents),
  and type, size and format are checked in the browser and again on the server. Files are stored on the
  server and only the patient and their clinic staff can open them. Images and PDFs can be previewed,
  a progress bar shows the upload, and uploaded files can be deleted.

### User activity analytics and insights dashboard (Minor)

- **Why:** a clinic admin needs to see how the clinic is used: how many patients book, come, cancel or
  miss their appointment, without counting bookings by hand.
- **How:** the endpoint `GET /api/booking/history/:clinic` is open only to the Clinic Admin of that clinic.
  It groups the clinic's bookings by day and by status in one SQL query and returns the last 7 days. The
  clinic admin overview shows the result as a bar chart (Recharts) with one bar per status (pending,
  checked in, completed, no-show, cancelled) and a tooltip with the exact numbers, next to cards for
  today's appointments and the staff on duty. The doctor and reception dashboards show counts by status
  for the selected day, and the Super User dashboard shows totals of clinics, doctors, receptionists
  and patients across the platform.

## Individual Contributions

### oaitlhaj

- **Contributions:** authentication for all roles (JWT login/logout, refresh tokens, auth guard), Google
  OAuth, 2FA, password reset by email, Super User management and clinic admin account creation, and the
  public API (API key, rate limiting, documentation).
  Frontend: login and register pages, Super User dashboard.

### ynoujoum

- **Contributions:** clinic registration and management, doctor and reception employee management,
  clinic and employee working hours, profile editing and avatar upload, contact page and Super User Inbox.
  Frontend: landing page, legal pages, dashboard layout, clinic admin dashboard, schedule view, protected
  routes with role guards.

### zbouchra

- **Contributions:** bookings module (booking logic, statuses, cancellation), appointment results and the
  file upload and management system (validation, secure storage, preview, progress, deletion). Frontend: reception dashboard with schedule days, table of appointments,
  check-in and result view.

### mgarouj

- **Contributions:** patient module (patient management and medical profile), clinic and doctor search,
  patient information form for doctors. Frontend: patient dashboard, search pages, doctor detail pages,
  booking history.

### mboulagh
- **Contributions:** real-time chat with Socket.IO, conversations, online status and favorite contacts.
  Frontend: doctor dashboard (daily list, finish appointment, stats, patient form), chat window.

## Known Limitations

- The HTTPS certificate is self-signed, so browsers show a warning on first visit.
- Google login and password-reset emails need valid credentials in `.env`.
