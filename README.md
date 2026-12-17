# MindCare

A browser-only mental health booking demo built with React, TypeScript and Vite.
Use fictional details. Sign-in and role checks demonstrate the interface only.
Anyone with access to the browser can inspect and change its local data.

## Run locally

Use Node 22.13+ or Node 24+ and npm. From the repository root run

```sh
npm ci
npm run dev
```

Open [MindCare](http://localhost:5173). No environment file, API key or database is required.

| Portal | Username | Password | Try it |
| --- | --- | --- | --- |
| [Patient](http://localhost:5173/login) | patient | patient | Book a video consultation and try a simulated payment |
| [Admin](http://localhost:5173/admin) | admin | admin | Add or edit people, pause bookings and cancel appointments |
| [Specialist](http://localhost:5173/specialist) | specialist | specialist | Edit Maya Reed’s schedule and profile, complete or cancel her visits |

To see the same appointment in each portal, book with Maya Reed. Sign in to each
portal in a separate tab in the same browser profile, or switch accounts in one tab.
The directory has 8 psychologists and 8 mental coaches. The demo starts with 30
patients and 60 visits. Patient registration creates a local account with a
password verifier. Staff portals use the fixed demo accounts above.

## Demo behavior

- Booking reserves an hourly slot in local time. Cancelling releases it. Changes
  to fees and working hours apply to future bookings.
- Checkout offers Credit card, PayPal and Pay later. The first two use fixed
  example details and save only the method on the demo visit. No provider is
  contacted and no funds move. Pay later is available under My appointments.
- Data changes are stored in localStorage under `mindcare.demo.v1`. Sign-in
  uses sessionStorage under `mindcare.session`. Nothing syncs between devices.
  To reset, close other demo tabs, remove those two entries in browser storage
  and reload. This discards local edits and registered demo accounts.
- The production build is static. Serve `dist/` with a fallback to `index.html`
  for deep links. Use localhost or HTTPS for browser cryptography.

## Project map

- `client/src/services/` contains the seed, local store, schedule and search.
- `client/src/pages/` groups public, patient, specialist and admin screens.
- `client/src/components/` and `layouts/` contain shared controls and the staff workspace.
- `client/src/styles/` holds the visual theme and responsive layouts.
- `tests/` checks search, seed data, appointment conflicts and payment rules.

Run `npm test`, `npm run lint` and `npm run build` to check the project.
The build includes strict TypeScript checks. Run `npm run preview` to inspect the build.

Before using real data, replace the demo store and sign-in with server-side
authentication, access checks, persistent storage and transactional booking.
The demo cannot coordinate simultaneous writes or provide production access controls.
