# Deployment Guide

This guide covers the deployment, configuration, and maintenance of the Portal System.

## Prerequisites

- Docker and Docker Compose
- Node.js 20+ (for local development)
- Git

## Environment Configuration

Create a `.env` file in the root directory (use `.env.example` as a template if available).
Required variables:

```env
NODE_ENV=production
PORT=5789
DATABASE_URL=file:./dev.db # Or your production DB URL
JWT_SECRET=your-strong-secret-key
```

## Docker Deployment

The application is containerized using Docker.

### Building and Running

1. **Build the image:**
   ```bash
   docker-compose build
   ```

2. **Start the services:**
   ```bash
   docker-compose up -d
   ```

3. **View logs:**
   ```bash
   docker-compose logs -f
   ```

### Infrastructure as Code

- `Dockerfile`: Multi-stage build for optimized production image.
- `docker-compose.yml`: Defines services, volumes, and networks.

## Maintenance

### Database Backups

Automated backups are configured via the `scripts/backup-db.ts` script.
To run a manual backup:

```bash
npm run db:backup
```

In production (Docker), you can run:

```bash
docker-compose exec app npm run db:backup
```

### Patch Management

1. Regular dependency updates:
   ```bash
   npm audit
   npm update
   ```
2. Rebuild Docker image after updates:
   ```bash
   docker-compose build --no-cache
   docker-compose up -d
   ```

### Rollback Procedures

If a deployment fails:
1. Revert the code to the previous stable commit.
2. Rebuild the Docker image.
3. Redeploy.

If database migration fails:
1. Restore from the latest backup in `backups/`.
2. Investigate migration issues locally.

## Scaling

For production workloads, the application is stateless (except for SQLite DB file).
To scale horizontally (if using an external database like PostgreSQL):
1. Update `docker-compose.yml` to set `replicas`.
2. Use a load balancer (Nginx/HAProxy) in front.

## Monitoring

- Health check endpoint: `GET /api/health`
- Structured logs are output to stdout (captured by Docker logging).
