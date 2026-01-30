# Venkat Cricket Academy Portal

A comprehensive portal for managing students, attendance, performance, and more.

## Security Features

This project implements robust security measures:

- **Authentication**: JWT-based authentication with secure storage and expiration.
- **Authorization**: Role-Based Access Control (RBAC) for Admin and Student roles.
- **Input Validation**: Request validation using Zod schemas.
- **Security Headers**: Helmet integration for setting HTTP security headers.
- **Rate Limiting**: Protection against brute-force and DDoS attacks.
- **Logging**: Structured logging with Winston and Morgan.
- **Database**: Prisma ORM with proper indexing for performance.

For detailed security policy, see [SECURITY.md](SECURITY.md).

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up the database:
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev`: Start both client and server in development mode.
- `npm run build`: Build the application for production.
- `npm run test`: Run automated tests.
- `npm run lint`: Lint the codebase.
- `npm run db:backup`: Create a backup of the SQLite database.

## Deployment

Refer to the CI/CD pipeline configuration in `.github/workflows/ci.yml` for deployment details.
