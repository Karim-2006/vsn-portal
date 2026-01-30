Venkat Cricket Academy (VCA) Portal

A comprehensive, full-stack management system designed for the Venkat Cricket Academy to streamline operations, track athlete performance, and manage administrative tasks efficiently.
🚀 Features
👑 Admin Portal

    Dashboard: Real-time overview of active students, attendance rates, and recent activities.
    Student Management: Full CRUD operations for student profiles, including photos and guardian details.
    Attendance Tracking: Mark and view daily attendance records.
    Performance Analytics: Record match statistics (runs, wickets, fitness scores) and generate performance trends.
    Announcement System: Broadcast important updates to students with priority levels.
    Data Import: Bulk import student and performance data via CSV/Excel.
    Reports: Generate and manage public reports visible to visitors.
    Audit Logs: Track all system actions for security and accountability.
    User Management: Manage system access and roles (Admin/Student).

🎓 Student Portal

    Personal Dashboard: View individual attendance records and performance graphs.
    Profile: Access personal details and player role information.
    Announcements: Stay updated with the latest academy news.

🌐 Public Access

    Public Reports: View academy-wide performance reports and statistics (curated by admins).

🛠️ Tech Stack
Frontend

    Framework: Vue.js 3 (Composition API)
    Language: TypeScript
    Build Tool: Vite
    Styling: Tailwind CSS
    State Management: Pinia
    UI Components: Headless UI, Lucide Icons

Backend

    Runtime: Node.js
    Framework: Express.js
    Database ORM: Prisma
    Database: SQLite (Development) / PostgreSQL compatible
    Validation: Zod

Security

    Authentication: JWT (JSON Web Tokens) with secure cookie/storage handling.
    Authorization: Role-Based Access Control (RBAC).
    Protection: Helmet (Security Headers), Express Rate Limit (DDoS protection), Bcrypt (Password Hashing).

⚡ Getting Started
Prerequisites

    Node.js (v18 or higher)
    npm (v9 or higher)

Installation

    Clone the repository

    git clone https://github.com/Karim-2006/vsn-ca-portal.git
    cd vsn-ca-portal

    Install dependencies

    npm install

    Database Setup Initialize the SQLite database and seed it with default data:

    npx prisma migrate dev

    Start the Application Run both the frontend and backend concurrently:

    npm run dev

        Frontend: http://localhost:5173
        Backend API: http://localhost:3001

🔑 Default Admin Credentials

Use these credentials to log in to the Admin Dashboard: * Email: admin@domain.com * Password: Password123!

    Note: For security, please change the admin password immediately after the first login via the Settings page.

📂 Project Structure

├── api/                 # Backend Express Application
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Auth, Logging, Error handling
│   ├── routes/          # API Route definitions
│   ├── schemas/         # Zod validation schemas
│   └── server.ts        # Entry point
├── prisma/              # Database Schema & Migrations
├── src/                 # Frontend Vue Application
│   ├── components/      # Reusable UI components
│   ├── composables/     # Shared logic (Hooks)
│   ├── pages/           # Application Views/Routes
│   ├── stores/          # Pinia State Stores
│   └── utils/           # Helper functions
└── ...config files

📜 Scripts
Command 	Description
npm run dev 	Starts frontend (Vite) and backend (Nodemon) in development mode.
npm run build 	Builds the frontend for production and compiles backend TypeScript.
npm run preview 	Preview the production build locally.
npm run lint 	Run ESLint to check for code quality issues.
npm run db:backup 	Creates a timestamped backup of the SQLite database.
🔒 Security

This project adheres to strict security practices: * Input Validation: All API inputs are validated against strict schemas. * Rate Limiting: APIs are rate-limited to prevent abuse. * Error Handling: Operational errors are handled gracefully without leaking stack traces to the client in production.

For more details, see SECURITY.md.
📄 License

Private Property of Venkat Cricket Academy. All Rights Reserved.