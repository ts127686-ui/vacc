# Hospital Management System

Stack: React (Vite) + Node.js/Express + PostgreSQL

## Run
1. Copy `.env.example` to `.env`
2. `docker-compose up -d db`
3. `psql -U postgres -d hms -f database/schema.sql`
4. Backend: `cd backend && npm install && npm run dev`
5. Frontend: `cd frontend && npm install && npm run dev`

## Modules
Auth & roles, Patients, Doctors, Appointments, Billing, Pharmacy, Laboratory, Wards/Beds, Reports
