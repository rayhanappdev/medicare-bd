# 🏥 MediCare BD — Doctor Appointment & Hospital Management System

A full-stack hospital management system built for Bangladesh: patients find doctors by department, book real time slots, reschedule or cancel visits, and hospital admins manage doctors, patients, prescriptions and see live statistics with charts.

**Author:** Md Rabbi Rayhan · Dhaka, Bangladesh

## ✨ Features

### For patients
- 🔍 Search doctors by name, hospital or degree; filter by 8 departments; sort by rating, fee or experience
- 👨‍⚕️ Rich doctor profiles — degree, experience, chamber days, hospital, consultation fee in ৳
- 📅 Real slot booking — working days and taken slots are enforced by the API (no double booking)
- 📱 Find your appointments by mobile number; reschedule or cancel anytime
- 🌙 Dark / light theme, fully responsive UI

### For hospital admin
- 🔐 Token-based admin login (demo: `admin@medicare.bd` / `admin123`)
- 📊 Dashboard with totals, revenue, department chart and next-7-days chart
- 🧑‍🤝‍🧑 Patient registry with blood group, age and address
- 💊 Prescriptions with medicine dose/duration/advice, linked to appointments
- ✅ Complete / no-show appointment management, doctor create-update-delete

## 🧱 Tech stack

| Layer | Technology |
|---|---|
| Frontend | Vanilla JS SPA (ES modules), custom CSS, canvas charts |
| Backend | Node.js (zero dependencies), layered REST API |
| Storage | JSON file store with atomic writes + Bangladeshi seed data |
| Auth | HMAC-signed expiring tokens |
| Tests | Node built-in test runner (14 tests) |

## 📁 Project structure

```
medicare-bd/
├── frontend/
│   ├── index.html
│   ├── css/                  # styles.css, components.css
│   └── js/
│       ├── app.js            # entry, theme + admin login
│       ├── router.js         # hash routing
│       ├── api.js            # API client
│       ├── state.js
│       ├── components/       # navbar, doctorCard, chart, modal, toast…
│       ├── views/            # home, doctors, doctorProfile, myAppointments, dashboard
│       └── utils/format.js
├── backend/
│   ├── src/
│   │   ├── server.js  app.js
│   │   ├── config/           # config.js, seed.js (BD doctors & hospitals)
│   │   ├── routes/router.js
│   │   ├── controllers/      # auth, doctor, appointment, patient, prescription, stats
│   │   ├── services/         # business logic incl. slot engine
│   │   ├── models/           # validation + JSON store
│   │   ├── middleware/       # auth, body parser, CORS, error handler
│   │   └── utils/            # http, dates, validation, id
│   └── tests/                # node:test suites
├── package.json
└── .env.example
```

## 🚀 Run it

```bash
# no install needed — zero dependencies, Node 18+
npm start
# open http://localhost:4000
```

Run the tests:

```bash
npm test
```

Optional environment variables are documented in `.env.example` (`PORT`, `TOKEN_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, …).

## 🔌 API overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/auth/login` | Admin login → token |
| GET | `/api/departments` | Departments with doctor counts |
| GET | `/api/doctors?search=&department=&sort=` | Search / filter / sort doctors |
| GET | `/api/doctors/:id/slots?date=YYYY-MM-DD` | Slot availability for a day |
| POST/PUT/DELETE | `/api/doctors[/:id]` | Manage doctors (admin) |
| GET | `/api/appointments?patientPhone=&status=&date=` | List appointments |
| POST | `/api/appointments` | Book (slot conflict → 409) |
| PATCH | `/api/appointments/:id/cancel` · `/reschedule` · `/complete` | Manage a booking |
| GET/POST | `/api/patients` | Patient registry |
| GET | `/api/patients/:id/history` | Patient visits + prescriptions |
| GET/POST | `/api/prescriptions` | Prescriptions |
| GET | `/api/stats` | Dashboard statistics (admin) |

## 📄 License

MIT © Md Rabbi Rayhan
