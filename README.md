# CareBook — Dental Appointment System

A runnable React + CSS frontend demo for a dental appointment booking platform. It uses browser `localStorage` for demo persistence; no backend or database is required.

## Features

- Responsive home page and specialty shortcuts
- Doctor directory with live text search and specialty filter
- Patient registration and login
- Appointment booking with date, time and reason
- Patient dashboard: view and cancel appointments
- Doctor dashboard: confirm, decline or complete requests
- Admin dashboard: add/remove dental specialists and manage all appointments
- Demo accounts and seeded dentist directory
- Data persists in `localStorage` between refreshes

## Requirements

- Node.js 18+ (recommended)
- npm

## Installation

1. Extract the ZIP.
2. Open a terminal in the extracted `carebook-doctor-appointment` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Demo login credentials

| Role | Email | Password |
| --- | --- | --- |
| Patient | `patient@carebook.com` | `patient123` |
| Doctor | `doctor@carebook.com` | `doctor123` |
| Admin | `admin@carebook.com` | `admin123` |

The login page includes quick-fill buttons for these accounts.

## Demo behavior and notes

- New registrations create patient accounts.
- The demo doctor account is linked to Dr. Aanya Sharma.
- Admin can add and remove doctors and change appointment status.
- Doctor can confirm/decline pending appointments and mark confirmed visits complete.
- Patient can book appointments and cancel their own bookings.
- The app stores users, doctors, appointments and the current session in `localStorage` under `cb_users`, `cb_doctors`, `cb_appointments` and `cb_session`.
- Use a fresh browser profile or clear those keys in DevTools to reset demo data.

## Important

This is a frontend demonstration, not a production-ready medical application. Authentication is intentionally simple and credentials are stored in localStorage. Do not use real patient information. A production system needs a secure backend, hashed passwords, authorization enforced server-side, audit logs, privacy controls, validated scheduling, and appropriate healthcare compliance.
