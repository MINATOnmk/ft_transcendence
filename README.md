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
- **File uploads:** result attachments and avatars are uploaded with type and size checks and can be
  previewed; only allowed users can open them.
- **Profiles:** every user has a profile page and can edit their information and upload an avatar.
- **Dashboards** with statistics and charts for admins.
- **Contact page:** future clinic admins request an account and anyone can report a bug; Super Users
  handle these messages in an Inbox.
- **Clinic map:** the doctor's page and the clinic page show where the clinic is on a map.
- **Privacy Policy** and **Terms of Service** pages, linked from the footer.

## Instructions

### Prerequisites

- Docker Engine and Docker Compose v2 or newer (tested with Docker 29.10 and Docker Compose v5.8)
- GNU Make (tested with 4.4)
- A recent Google Chrome (the target browser)
- Google OAuth credentials (only needed for "Sign in with Google")
- An SMTP account (only needed for password-reset emails)

Node.js and PostgreSQL do not need to be installed on your machine: they run inside the containers
(Node.js 22 and PostgreSQL 15).

### Setup and run

1. Enter the repository:
    ```bash
    cd ft_transcendence
    ```
2. Create your environment file from the example and fill in the values:

    ```bash
    cp .env.example .env
    ```

    | Group        | Variables                                                                                                                                                     |
    | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | Database     | `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`                                                                                                           |
    | Backend      | `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_NAME`, `PORT`                                                               |
    | Auth         | `JWT_SECRET`                                                                                                                                                  |
    | Google OAuth | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`, `FRONTEND_URL`                                                                             |
    | Email        | `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS`, `MAIL_FROM`                                                                                               |
    | Storage      | `DATA_PATH` (host folder for the PostgreSQL data, default `~/data/postgres`)                                                                                  |
    | Super User   | `SUPER_ADMIN_EMAIL`, `SUPER_ADMIN_PASSWORD`, `SUPER_ADMIN_FIRST_NAME`, `SUPER_ADMIN_LAST_NAME` (required: the first account, created when the backend starts) |

    `.env` is ignored by Git. Never commit it.

3. Build and start everything with one command:
    ```bash
    make
    ```
4. Open **https://localhost:5666** in Chrome. The certificate is self-signed, so accept the browser warning
   the first time.
5. Log in with `SUPER_ADMIN_EMAIL` and `SUPER_ADMIN_PASSWORD` from your `.env`. On every start, the backend
   creates this Super User if it does not exist yet, and fills in the list of cities and specialties.
   From there:
    - the Super User creates clinic admin accounts (directly, or from a request received in the Inbox);
    - a clinic admin creates their clinic and adds its doctors and receptionists;
    - patients create their own account from the sign-up page.

### Services and URLs

| URL                             | Service                                  |
| ------------------------------- | ---------------------------------------- |
| https://localhost:5666          | Web application (Nginx → React frontend) |
| https://localhost:5666/api      | REST API (Nginx → NestJS backend)        |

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

We used AI chat assistants as a helper for **debugging, testing and information only**. The application code was
written by the team; we did not paste AI-generated code into the project.

- **Debugging:** we pasted error messages and stack traces (backend errors, browser console warnings, Docker and
  build errors) into the chat to understand what they meant and where to look. We then found and fixed the
  problem ourselves in the code.
- **Information and learning:** we asked questions to understand concepts and library APIs, for example how
  NestJS guards and roles work, how TypeORM relations are declared, how JWT refresh tokens and HTTP-only
  cookies work, and how TOTP-based 2FA works.
- **Comparing options:** we asked about the pros and cons of technical choices (for example PostgreSQL vs.
  other databases, or WebSockets vs. polling) before deciding as a team.
- **Testing:** we used AI to help us test the project: listing the cases to check for a feature (valid and
  invalid inputs, what each role may and may not do, edge cases such as two patients booking the same
  slot), writing `curl` requests to check the API responses and error codes, and checking that the
  application still starts on an empty database after big changes.

Everything we learned from AI was checked against the official documentation, tested in the project, and
discussed with the team before we used it.

## Team Information

| Member   | Role(s)                     | Responsibilities                                                                                                                                           |
| -------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| mgarouj  | Product Owner + Developer   | Defines the product vision, prioritizes features and validates completed work. Builds the patient side and the doctor search.                              |
| mboulagh | Project Manager + Developer | Organizes weekly meetings, tracks progress and deadlines, and keeps the team coordinated. Builds the real-time chat and the doctor environment.            |
| ynoujoum | Technical Lead + Developer  | Makes architecture and tech-stack decisions, reviews pull requests and maintains code quality. Builds clinic and staff management, dashboards and layouts. |
| zbouchra | Developer                   | Builds the booking system, booking results and the reception environment.                                                                                  |
| oaitlhaj | Developer                   | Builds authentication (JWT, Google OAuth, 2FA) and the Super User administration.                                                                          |

## Project Management

- **Work organization:** We hold a weekly team meeting to review progress and plan the next steps.
  Tasks are split by feature and by user role, so each member owns a clear part of the project.
- **Tools:** GitHub Pull Requests. Every change goes through a pull request with review.
  A CI check (lint-pr.yml) enforces the commit message format on every pull request
  (see [CONTRIBUTING.md](CONTRIBUTING.md)).
- **Communication:** We use Discord for day-to-day communication.

## Technical Stack

| Layer          | Technologies                                                                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend       | React 19, TypeScript, Vite, React Router, Tailwind CSS 4, Base UI, react-hook-form + Zod, Recharts, socket.io-client, Axios                       |
| Backend        | NestJS, TypeScript, TypeORM, Passport (JWT, Google OAuth 2.0), argon2, otplib (2FA), Socket.IO, Multer (uploads), Nodemailer, `@nestjs/throttler` |
| Database       | PostgreSQL 15                                                                                                                                     |
| Infrastructure | Docker Compose, Nginx (HTTPS reverse proxy)                                                                                                       |

**Why these choices:**

- **React + NestJS:** both use TypeScript, so the whole team works in one language. We chose NestJS
  mainly for its clear modular structure, and React for its reusable components and large ecosystem.
- **PostgreSQL:** the data is strongly relational (clinics, staff, slots, bookings, results), so a
  relational database with foreign keys and transactions is the natural fit.
- **TypeORM:** entities are TypeScript classes that match the NestJS style and keep the schema in code.
- **Nginx:** a single HTTPS entry point for the frontend, the REST API (`/api`) and WebSockets.

## Database Schema

![Database schema diagram](image.png)

PostgreSQL, managed with TypeORM. All primary keys are `uuid`, and every table has `created_at` / `updated_at` timestamps, you can see the db in [dbdiagram.io](https://dbdiagram.io/d/6aad72e86d586d617e6c2515).

## Features List

| Feature                    | Description                                                                                                                                                                                                                                                                                                                                                       | Team member(s)                                             |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Authentication             | Sign up, log in and log out with email and password (argon2 hashed and salted). JWT access and refresh tokens are stored in HTTP-only cookies, and users can reset a forgotten password by email                                                                                                                                                                  | oaitlhaj                                                   |
| Google OAuth               | Sign up and log in with a Google account; the backend handles the OAuth 2.0 callback and links it to the user                                                                                                                                                                                                                                                     | oaitlhaj                                                   |
| Two-factor authentication  | Users turn on 2FA with an authenticator app; after the password, a 6-digit code is required to log in                                                                                                                                                                                                                                                             | oaitlhaj                                                   |
| Super User admin           | View, create, edit and delete clinic admins and clinics, with platform statistics on the overview page                                                                                                                                                                                                                                                            | oaitlhaj                                                   |
| Role dashboards            | A separate dashboard for each role (Super User, Clinic Admin, Receptionist, Doctor, Patient), with its own screens, navigation and allowed actions                                                                                                                                                                                                                | all members                                                |
| Clinic management          | The Clinic Admin creates, edits and deletes their clinic: name, description, logo, contact details, city, address, specialties and working hours                                                                                                                                                                                                                  | ynoujoum                                                   |
| Staff management           | The Clinic Admin adds and removes doctors and receptionists, and sets each staff member's working hours                                                                                                                                                                                                                                                           | ynoujoum                                                   |
| Clinic activity dashboard  | The Clinic Admin overview shows the clinic's appointments of the last 7 days as a bar chart by status (pending, checked in, completed, no-show, cancelled), with today's appointments and the staff on duty                                                                                                                                                       | ynoujoum                                                   |
| Schedules                  | Weekly and daily schedule views for doctors and reception, built from the clinic and staff working hours                                                                                                                                                                                                                                                          | zbouchra                                                   |
| Doctor search              | Patients search doctors by name, specialty and city, sort the results (name A–Z or Z–A, city, newest) and move through pages                                                                                                                                                                                                                                      | mgarouj                                                    |
| Patient environment        | The patient dashboard: search doctors, view a doctor's profile, see upcoming and past appointments, and manage account settings                                                                                                                                                                                                                                   | mgarouj                                                    |
| Patient medical profile    | Patients fill in their medical record (blood type, allergies, medical history, chronic conditions, current medications, emergency notes), which their doctors can read                                                                                                                                                                                            | mgarouj                                                    |
| Booking                    | Patients see a doctor's free slots, book an appointment and cancel it; a slot can only have one active booking                                                                                                                                                                                                                                                    | zbouchra                                                   |
| File upload and management | Doctors upload result files (images and documents) with a progress bar; type and size are checked in the browser and on the server. Files are stored securely and only the patient and their clinic staff can open them; images and PDFs can be previewed                                                                                                         | zbouchra                                                   |
| Booking results            | After a completed appointment, the doctor writes one result for the booking: symptoms, diagnosis, treatment, prescription, recommendations, requested lab tests, and whether a follow-up is needed (with its date). The doctor can attach files such as lab reports or scans. The patient reads the result and downloads the files from their appointment history | zbouchra                                                   |
| Reception environment      | The receptionist dashboard: see the day's appointments, check patients in, mark no-shows and manage bookings for the clinic                                                                                                                                                                                                                                       | zbouchra                                                   |
| Real-time chat             | One-to-one staff chat over WebSockets, with online status, read state and pinned contacts                                                                                                                                                                                                                                                                         | mboulagh                                                   |
| Doctor environment         | The doctor dashboard: daily schedule, list of patients, access to each patient's medical profile, and writing results                                                                                                                                                                                                                                             | mboulagh                                                   |
| Profiles and avatars       | Every role has a profile page; users edit their information, change their email, and upload an avatar (a default avatar is shown if none)                                                                                                                                                                                                                         | ynoujoum, with each role's profile page built by its owner |
| Contact page and Inbox     | Public contact page to request a clinic admin account or report a problem; Super Users read, resolve and delete messages in an Inbox and create the account from a request                                                                                                                                                                                        | ynoujoum                                                   |
| Legal pages                | Privacy Policy and Terms of Service, linked from the footer and the sign-up form                                                                                                                                                                                                                                                                                  | ynoujoum                                                   |
| Clinic location map        | The doctor's page seen by patients and the clinic admin's clinic page show the clinic on a Google map, built from its address and city                                                                                                                                                                                                                            | ynoujoum                                                   |

## Modules

| Module                                         | Type                      | Pts    | Team member(s)                                                            |
| ---------------------------------------------- | ------------------------- | ------ | ------------------------------------------------------------------------- |
| Framework for frontend and backend             | Major                     | 2      | All members                                                               |
| ORM                                            | Minor                     | 1      | All members                                                               |
| Support for additional browsers                | Minor                     | 1      | All members (testing)                                                     |
| Advanced search                                | Minor                     | 1      | mgarouj                                                                   |
| Standard user management and authentication    | Major                     | 2      | oaitlhaj (auth), ynoujoum (profile editing, avatars)                      |
| Advanced permissions system                    | Major                     | 2      | oaitlhaj (Super User CRUD, guards), ynoujoum (role routes and dashboards) |
| Organization system                            | Major                     | 2      | All members                                                               |
| Custom-made design system                      | Minor                     | 1      | All members                                                               |
| 2FA                                            | Minor                     | 1      | oaitlhaj                                                                  |
| OAuth 2.0                                      | Minor                     | 1      | oaitlhaj                                                                  |
| Users interact with other users                | Major                     | 2      | mboulagh (chat, friends), ynoujoum and role owners (profiles)             |
| Real-time features                             | Major                     | 2      | mboulagh                                                                  |
| User activity analytics and insights dashboard | Minor                     | 1      | ynoujoum                                                                  |
| Booking system (Module of choice)              | Major                     | 2      | zbouchra                                                                  |
| Location map (Module of choice)                | Minor                     | 1      | ynoujoum                                                                  |
| **Total**                                      | 7 Major × 2 + 8 Minor × 1 | **22** |                                                                           |

**Point calculation:** 7 Major modules × 2 = 14 points, plus 8 Minor modules × 1 = 8 points, for **22 points**.
The subject requires 14 points; anything above counts as a bonus, capped at 5 points. We claim 8 points more
than required on purpose, so that the project still reaches 14 + 5 if a module is not validated during the
evaluation.

**Why these modules:** a clinic platform depends on roles (permissions), clinics (organizations),
staff communication (chat and real-time updates), secure accounts (OAuth, 2FA), a good patient search,
a view of how the clinic is used (activity analytics), at its core a reliable booking system, and a map
that shows patients where the clinic is (our two modules of choice).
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
- **Team:** every member made their part work inside the clinic. ynoujoum built clinic and staff management
  and the shared `ClinicAccessService` that checks a user belongs to the clinic; zbouchra limited bookings and
  the reception desk to the clinic; mboulagh grouped the chat and online status by clinic; mgarouj made patient
  data visible only to the staff of clinics where the patient has a booking, and built the clinic search; oaitlhaj built the creation
  of clinic admin accounts by the Super User.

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

### Booking system — Module of choice (Major)

- **Why we chose it:** booking an appointment is the heart of ClinicFlow, and none of the listed modules
  covers it. A booking system for clinics is more than a form: free times come from each doctor's working
  hours, many patients book at the same time, and an appointment goes through several steps handled by
  different roles.
- **Technical challenges:**
  - **Availability from working hours:** `POST /api/slots/availability` builds a doctor's day in
    30-minute slots from their working hours in that clinic, and marks each slot free or taken. Times use
    the clinic's local time (`Africa/Casablanca`, the server runs in UTC), and an appointment must start at
    least 5 minutes after it is booked.
  - **Concurrent bookings:** two patients can click the same slot at the same moment. A partial unique
    index allows only one active (not cancelled) booking per slot, and another unique index stops duplicate
    slots for a doctor. Booking runs in a transaction with a PostgreSQL advisory lock, so a patient can
    book only one slot per day with the same doctor, even with a double click. A lost race returns
    `409 Conflict`, never a `500`.
  - **Appointment lifecycle:** `PENDING` → `CHECKED_IN` (receptionist) → `COMPLETED` (doctor).
    Patients and receptionists can cancel (`CANCELLED`) only before the appointment starts. Each role can
    only make its own changes, and a change is saved only if the booking still has the expected status, so
    two people changing the same booking at once cannot overwrite each other. An hourly scheduled task
    (`@nestjs/schedule`) marks appointments still pending 2 hours after their end as `NO_SHOW`.
  - **Access rules tied to bookings:** staff only see bookings of their own clinic and patients only their
    own. A doctor can read a patient's medical record only with a checked-in or completed visit, or a
    pending one that is still upcoming.
- **How it adds value:** patients book and cancel online at any time; receptionists run the desk (the
  day's appointments, check-in, cancellations); doctors get their schedule and write the result of each
  completed visit; clinic admins see the activity in the analytics dashboard, which is built from booking
  data.
- **Why it deserves Major status:** it spans the whole stack and four roles: the `slots`, `booking`,
  `results` and scheduled-task backend modules, database constraints for concurrency, and the patient
  booking dialog, appointment history, reception dashboard and schedule views in the frontend. It solves
  real problems (time zones, race conditions, status transitions) instead of simple create/read/update/delete.
- **How:** NestJS modules `slots`, `booking`, `results` and `tasks`, TypeORM entities with unique indexes,
  and React pages for each role. Main endpoints: `POST /api/slots/availability`, `POST /api/booking`,
  `PATCH /api/booking/:id`, `GET /api/booking/me`.

### Location map — Module of choice (Minor)

- **Why we chose it:** before booking, a patient needs to know where the clinic is, and an address alone is
  hard to use in a city they do not know. None of the listed modules covers this.
- **Technical challenges:**
  - **A safe map link from typed data:** the address and city come from what the clinic admin typed. They are
    joined and passed through `encodeURIComponent`, so commas, accents or Arabic letters in an address cannot
    break the link or add other parameters to it, and the frame always points to Google Maps.
  - **No secret in the browser:** the map uses Google's embed link (`output=embed`), which needs no API key,
    so no key has to be stored in the frontend or in `.env`.
  - **Only public data:** the clinic's address was added to the doctor's public data, so the patient page can
    show the map without opening any private clinic route.
  - **Missing data and page speed:** the map is shown only when the clinic has an address or a city, it loads
    lazily, and it fits small and large screens.
- **How it adds value:** patients see where the clinic is on the doctor's page before they book, and the
  clinic admin sees the same map on the clinic page, so a wrong address is noticed and fixed.
- **Why it deserves Minor status:** it is a frontend feature built on an existing map service, with a small
  change to the public doctor data. It has no data model of its own, so it is a Minor module, not a Major one.
- **How:** an `iframe` that loads `https://www.google.com/maps?q=<address, city>&z=15&output=embed`, in
  `frontend/src/pages/DoctorProfile/DoctorProfile.tsx` (patient view, `/patient/doctors/:id`) and
  `frontend/src/pages/clinicAdmin/Clinic.tsx` (clinic admin view).

## Individual Contributions

### oaitlhaj

- **Contributions:** authentication for all roles (JWT login/logout, refresh tokens, auth guard), Google
  OAuth, 2FA, password reset by email, Super User management and clinic admin account creation.
  Frontend: login and register pages, Super User dashboard.
- **Challenges:**
  - **Google login skipped 2FA:** a user with 2FA turned on could log in with Google without typing the
    code. The Google callback now runs the same 2FA check as the password login and asks for the code first.
  - **Users logged out every 15 minutes:** when the short access token expired, users were sent back to the
    login page. The frontend now catches the `401`, gets a new access token with the refresh token (one
    refresh shared by all the requests that failed at the same time) and replays the request.
  - **One person, two accounts:** `Ali@gmail.com` and `ali@gmail.com` were treated as two different users.
    Emails are now trimmed and lowercased everywhere before they are saved or compared.

### ynoujoum

- **Contributions:** clinic registration and management, doctor and reception employee management,
  clinic and employee working hours, profile editing and avatar upload, contact page and Super User Inbox.
  Frontend: landing page, legal pages, dashboard layout, clinic admin dashboard, schedule view, protected
  routes with role guards, and the clinic location map on the clinic and doctor pages.
- **Challenges:**
  - **Reaching another clinic's data:** changing the clinic id in a request was enough to read or change
    another clinic's staff or working hours. A shared `ClinicAccessService` now checks, in every controller,
    that the clinic belongs to the logged-in user before doing anything.
  - **Time zones in working hours:** the server runs in UTC, so "today" and "on duty now" were wrong for a
    clinic in Morocco around midnight. Dates are now computed in the clinic's time zone
    (`Africa/Casablanca`) with moment-timezone, and working hours are validated: the start must be before
    the end, and staff hours must fit inside the clinic's hours.
  - **Avatar upload for five roles:** each role needed the same upload rules. One `imageUpload(field, folder)`
    interceptor now handles storage, random file names, allowed types and size limit for every role.

### zbouchra

- **Contributions:** bookings module (booking logic, statuses, cancellation), appointment results and the
  file upload and management system (validation, secure storage, preview, progress). Frontend: reception dashboard with schedule days, table of appointments,
  check-in and result view.
- **Challenges:**
  - **Two patients booking the same slot:** two requests sent at the same moment could both get the same
    slot. A unique index now allows only one active booking per slot, and the second request gets a clear
    `409 Conflict` answer instead of a server error.
  - **Double click on "Book":** a patient may only book one slot per day with the same doctor, but two
    requests sent together both passed the check. Booking now runs in a transaction with a PostgreSQL
    advisory lock on the patient, the doctor and the day, so the second request waits and then sees the
    first booking.
  - **Past slots still bookable:** slots of the current day that had already started could still be booked,
    because times were compared in UTC. Booking times now use the clinic's local time
    (`Africa/Casablanca`), and an appointment must start at least 5 minutes after the booking.

### mgarouj

- **Contributions:** patient module (patient management and medical profile), clinic and doctor search,
  patient information form for doctors. Frontend: patient dashboard, search pages, doctor detail pages,
  booking history.
- **Challenges:**
  - **Medical data open to any staff member:** some patient routes returned data to any logged-in staff
    member. Patients now only see their own data, clinic staff only see patients who have a booking in
    their clinic, and the list of all patients is open to the Super User only.
  - **Search results jumping between pages:** without a fixed order, the same doctor could appear on two
    pages or on none. Results are now sorted by last name in a stable order before they are split into pages.
  - **Medical profile too strict:** patients had to fill in every medical field at once. The fields were made
    optional, and the forms are validated with Zod in the browser and with class-validator on the server.

### mboulagh

- **Contributions:** real-time chat with Socket.IO, conversations, online status and favorite contacts.
  Frontend: doctor dashboard (daily list, finish appointment, stats, patient form), chat window.
- **Challenges:**
  - **Chat polling every 4 seconds:** the first version of the chat asked the server for new messages every
    4 seconds, which was slow and loaded the server. It now uses Socket.IO events, and the unread counter
    was fixed at the same time.
  - **Wrong online status with several tabs:** closing one tab marked the user offline. The gateway now
    keeps the list of open sockets for each user, and the user goes offline only when the last one closes.
  - **Unprotected chat:** the chat REST routes and the socket accepted requests without a login. Both now
    require a valid JWT, and a socket without a valid token is disconnected.

## Known Limitations

- The HTTPS certificate is self-signed, so browsers show a warning on first visit.
- Google login and password-reset emails need valid credentials in `.env`.
