# Stage 1: Build the frontend
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
# Install all dependencies (including dev) for building
RUN npm ci --legacy-peer-deps

COPY . .
RUN npm run build

# Stage 2: Production image
FROM node:20-alpine

# Install OpenSSL for Prisma engine compatibility
RUN apk add --no-cache openssl

WORKDIR /app

COPY package.json package-lock.json ./

# Install production dependencies + prisma CLI for generate
RUN npm ci --only=production --legacy-peer-deps && \
    npm install -g tsx prisma@5

# Copy built frontend and backend
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/dist-api ./dist-api
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/scripts ./scripts

# Generate Prisma Client
RUN prisma generate

# Create logs directory and set permissions
RUN mkdir -p /app/logs && chown -R node:node /app

# Expose port
EXPOSE 5789

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget --quiet --tries=1 --spider http://localhost:5789/health || exit 1

# Set environment to production
ENV NODE_ENV=production

# Use non-root user for security
USER node

# Start the server using the compiled JS
CMD ["node", "dist-api/server.js"]
