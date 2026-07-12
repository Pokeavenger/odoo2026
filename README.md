# 🚚 TransitOps: Smart Transport Operations Platform

TransitOps is a state-of-the-art enterprise fleet and transit operations management platform designed to automate, optimize, and secure transport workflows. Built to replace archaic spreadsheet-based tracking, TransitOps integrates a high-performance database layer, real-time dispatch checks, and safety scoring to keep fleets running at peak efficiency.

---

## 🎯 Purpose of TransitOps

Managing modern logistics and transport operations involves hundreds of moving parts—drivers, vehicles, routes, cargo capacities, license renewals, maintenance intervals, fuel efficiency, and operational expenses. 

Traditional approaches rely on scattered spreadsheets or simple CRUD systems that are prone to:
1. **Human Error:** Accidentally overloading a van beyond its capacity, causing mechanical failures.
2. **Compliance Risks:** Dispatching a driver whose heavy-goods vehicle (HGV) license has expired.
3. **Double Booking:** Assigning already active vehicles or drivers to new trips, causing bottlenecks.
4. **Inefficient Analysis:** Failing to tie fuel usage and repairs back to vehicle ROI.

**TransitOps** was built to eliminate these vulnerabilities by making the database itself the "single source of truth." By embedding business validation directly inside the database through triggers and constraints, TransitOps makes operational failures structurally impossible.

---

## 💡 Key Advantages & Value Proposition

Why use TransitOps instead of conventional logistics software?

*   **🛡️ Hardened Database-Level Security & Business Logic**
    Unlike platforms that rely purely on frontend/backend validations, TransitOps utilizes **PostgreSQL triggers**. If a user tries to schedule a vehicle undergoing engine maintenance, or exceeds a vehicle's capacity, the database throws an exception and halts the transaction. This guarantees data integrity even if API routes or frontends bypass validation.
*   **📊 Dynamic Operational KPIs in Real Time**
    Calculations like *Fleet Utilization*, *Active Trips*, *Vehicles in Shop*, and *Operational Cost per Vehicle* are computed dynamically using optimized PostgreSQL views (`vw_dashboard_kpis`, `vw_vehicle_operational_cost`). No complex background jobs are needed; dashboards reflect instant operational states.
*   **🚛 Vehicle ROI & Efficiency Tracking**
    By combining fuel logs and maintenance logs directly with acquisition costs, TransitOps computes real-time financial metrics (such as Distance per Liter and Vehicle ROI). Fleet managers can easily spot cost-draining vehicles.
*   **🔑 Role-Based Access Control (RBAC)**
    Operations are securely separated. Drivers log fuel and mileage; safety officers track safety scores; fleet managers coordinate dispatches; and financial analysts evaluate costs.
*   **⚡ Modern, Light & High Performance**
    No heavy ORMs. The backend communicates via raw, optimized SQL queries to maximize performance, scalability, and execution speed.

---

## 🛠️ Comprehensive Tech Stack

TransitOps is built as a highly responsive monorepo:

### **Backend (API & Database)**
*   **Runtime:** Node.js (configured with modern ES Modules syntax).
*   **Framework:** Express.js for clean routing and middleware handling.
*   **Database:** PostgreSQL (utilizing `pg` Client Pool for query pooling and performance).
*   **Security:** Password hashing via `argon2` (highly resistant to GPU brute-force attacks) and session control with `jsonwebtoken` (stored in secure HTTP-only cookies to eliminate XSS token theft).

### **Frontend (Dashboard)**
*   **Core:** React (v19) + Vite (for instantaneous hot module reloading and fast bundle sizes).
*   **Styling:** Sass (SCSS) + Vanilla CSS (featuring glassmorphism, tailored HSL color palettes, responsive grids, and micro-animations to offer a premium dashboard feel).
*   **State & Networking:** Axios for API requests (structured via a Vite reverse proxy configuration to transparently route `/api` calls, preventing CORS errors).

### **Data Seeding Automation**
*   **Automation:** Python 3.x.
*   **Libraries:** `psycopg2-binary` (PostgreSQL driver) and `python-dotenv`. Self-installs missing libraries on first run.

---

## ⚙️ Core Functionalities

TransitOps is divided into specific portals according to operational roles:

### 1. 🔑 User Authentication & RBAC
*   Secure Login and Registration.
*   Four distinct roles with tailored permissions: **Fleet Manager**, **Driver**, **Safety Officer**, and **Financial Analyst**.

### 2. 📋 Fleet & Driver Management
*   **Vehicles:** Registration, load capacity, odometer tracking, acquisition cost, and region.
*   **Drivers:** Contact info, license category, safety score tracking, and automated license expiry checks.

### 3. 🗺️ Trip Lifecycle (State Engine)
*   **Draft:** Planning phase. Cargo limits are validated against the vehicle's maximum load capacity.
*   **Dispatched:** Active phase. Transitions vehicle and driver status to `On Trip` automatically. Verifies that both are `Available` and that the driver's license is currently valid.
*   **Completed:** Ends the trip, records actual distance traveled and fuel consumed, and returns vehicle & driver to `Available`.
*   **Cancelled:** Aborts the trip, freeing vehicle and driver immediately.

### 4. 🔧 Maintenance & Costs
*   **Maintenance Logs:** Scheduling repairs. Opening a ticket changes the vehicle status to `In Shop`. Closing the ticket returns it to `Available`.
*   **Fuel Logs:** Logs fuel purchases, calculating exact mileage metrics (km/liter).
*   **Expenses:** Groups all auxiliary costs (e.g. tolls, permits) by vehicle.

---

## 🏗️ Repository Directory Structure

```
├── backend/                  # Node.js + Express API Backend
│   ├── src/
│   │   ├── config/           # Database pool configuration (database.js)
│   │   ├── controller/       # Controllers handling API endpoints
│   │   ├── middleware/       # JWT verification & validation
│   │   ├── queries/          # Raw SQL queries
│   │   ├── repository/       # Database queries executor
│   │   ├── routes/           # Routing middleware configuration
│   │   └── service/          # Password hashing and token generation services
│   ├── .env                  # Port, JWT keys, and Database Connection URL
│   ├── schema.sql            # Core SQL schema, triggers, and views
│   ├── seed.py               # Expanded Python auto-seeder (100 users, 50 vehicles, 150+ trips)
│   └── server.js             # Server entrypoint
│
└── frontend/                 # React + Vite + Sass Frontend SPA
    ├── src/
    │   ├── app/              # Router (app.route.jsx) and global SCSS variables (index.scss)
    │   ├── features/         # Features split into Auth, Vehicles, Trips, Reports, etc.
    │   └── shared/           # Common components (Header, Navbar, Sidebar, API client)
    ├── vite.config.js        # Vite config with API reverse proxy
    └── index.html            # Main HTML entrypoint
```

---

## 🚀 Setting Up the Project

### 1. Database Configuration & Seeding
1. Make sure your local PostgreSQL database is active.
2. In `backend/.env`, set your connection URL:
   ```properties
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/Transit_ops1
   ```
3. Run the Python seeder in the backend directory. This will wipe any existing structure, create the tables, inject the triggers, and seed 100 users, 50 vehicles, 60 drivers, 150+ trips, fuel logs, and maintenance logs:
   ```bash
   cd backend
   python seed.py
   ```

### 2. Start the Backend API
1. Install backend packages:
   ```bash
   cd backend
   npm install
   ```
2. Start the Express server in development auto-reload mode (runs on port `4000`):
   ```bash
   npm run dev
   ```

### 3. Start the Frontend Dashboard
1. Install frontend packages:
   ```bash
   cd ../frontend
   npm install
   ```
2. Launch the Vite development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

---

## 🔑 Pre-seeded Logins (Password: `Password123`)

| Email | Role | Target Dashboard View |
| :--- | :--- | :--- |
| `manager@transitops.com` | Fleet Manager | Fleet Dispatch & Trip scheduling |
| `driver@transitops.com` | Driver | Fuel Logging & Trip execution |
| `safety@transitops.com` | Safety Officer | Safety scores & License monitoring |
| `finance@transitops.com` | Financial Analyst | Vehicle ROI, Fuel costs, & Expenses |
| `user1@transitops.com` to `user96@transitops.com` | Mixed | Full dataset views |
