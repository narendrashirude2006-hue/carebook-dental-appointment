# CareBook — Dental Appointment System

CareBook is a responsive frontend demo for finding dental specialists and managing appointment requests. Patients can browse dentists and request visits, while doctor and admin accounts have dashboards for managing those requests.

> **Demo only:** This project runs entirely in the browser and stores demo data in `localStorage`. It has no backend or database and is not suitable for real patient or health information.

## Project features

- **Home page:** Responsive landing page with specialty shortcuts and a three-step booking overview.
- **Dentist directory:** Search by dentist, specialty, or location; filter by specialty; view experience, availability, ratings, and consultation fees.
- **Patient accounts:** Register or sign in, book an appointment, review bookings, and cancel a booking.
- **Doctor dashboard:** Review requests for the signed-in doctor, confirm or decline pending requests, and mark confirmed visits as completed.
- **Admin dashboard:** Add or remove dentists, review registered patients, view all appointments, and change appointment statuses.
- **Appointment requests:** Select a date, available demo time slot, and optional reason. New requests start as pending.
- **Browser persistence:** Demo accounts, dentist records, appointments, and the current session remain in the browser between refreshes.

## User journeys

1. Browse the dentist directory and use search or specialty filters.
2. Sign in with a demo account or register as a patient.
3. Choose a dentist, select a date and time, and submit an appointment request.
4. The doctor can confirm or decline the request. Patients can see its status in their dashboard.
5. Admins can manage the dentist directory and appointments across the demo.

## Technology

- React and JavaScript
- Vite development server and production bundler
- CSS for responsive styling
- Lucide React for icons
- Browser `localStorage` for demo persistence

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

## Run locally

From the project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically <http://localhost:5173>).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Patient | `patient@carebook.com` | `patient123` |
| Doctor | `doctor@carebook.com` | `doctor123` |
| Admin | `admin@carebook.com` | `admin123` |

The login screen also provides quick-fill options for demo accounts. These credentials are for this frontend demo only and must not be reused for real accounts.

## Data and reset

The app stores demo data in browser `localStorage`:

- `cb_users` — demo user accounts
- `cb_doctors` and `cb_dental_doctors_v1` — dentist directory
- `cb_appointments` — appointment requests and statuses
- `cb_session` — currently signed-in demo account

Data is local to the browser profile and is not shared across devices. To reset the demo, sign out and clear the keys above in your browser's developer tools, or use a fresh browser profile.

## Project structure

```text
carebook-doctor-appointment/
├── index.html          # Vite HTML entry point
├── package.json        # Dependencies and npm scripts
├── package-lock.json   # Locked dependency versions
├── src/
│   ├── App.jsx         # Pages, demo data, booking flow, and dashboards
│   ├── main.jsx        # React application entry point
│   └── styles.css      # Application and responsive styles
└── README.md
```

## Limitations and security

CareBook is a portfolio/demo frontend, not a production medical application. Authentication and authorization are implemented only in client-side demo code, and credentials and other data are stored in browser `localStorage`. A production service would need a secure backend, server-enforced authorization, properly hashed passwords, validated scheduling, audit logging, privacy protections, and applicable healthcare compliance. Do not enter real patient information.
