# Company Attendance Management Frontend

Responsive React interface built with Vite, React Router, Axios, Tailwind CSS, and Lucide icons.

## Run locally (Windows PowerShell)

Start the NestJS backend in one terminal:

```powershell
Set-Location D:\Projects\Attendance-Management\backend
npm run start:dev
```

Start the frontend in a second terminal:

```powershell
Set-Location D:\Projects\Attendance-Management\frontend
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`).
The backend permits that local development origin by default. Set
`FRONTEND_ORIGIN` in the backend environment if the frontend uses a different
origin.

The department management page uses `GET /departments`, `POST /departments`,
`PATCH /departments/:id`, and `DELETE /departments/:id`. Set `VITE_API_URL` if
the backend is not at `http://localhost:3000`.

Authentication, employee records, attendance records, leave requests, team
data, and reports are currently presented as clearly labeled demo data. Their
backend APIs are not implemented yet; demo actions do not persist to PostgreSQL.
The login and signup forms are also demo-only. The login page and workspace
role switch let you preview Admin/HR, Manager, or Employee screens; this does
not change account permissions. Signup creates an Employee demo profile. A
real system must authenticate users and assign roles on the backend. Signup
keeps only the demo name, email, and Employee role in browser storage; it never
stores the password.

## Checks

```powershell
npm run lint
npm run build
```
