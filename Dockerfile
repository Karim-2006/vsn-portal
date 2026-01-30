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

WORKDIR /app

COPY package.json package-lock.json ./

# Install production dependencies
RUN npm ci --only=production --legacy-peer-deps

# Install tsx globally to run the TypeScript backend
RUN npm install -g tsx

# Copy built frontend
COPY --from=builder /app/dist ./dist

# Copy backend source
COPY --from=builder /app/api ./api
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/scripts ./scripts

# Generate Prisma Client
RUN npx prisma generate

# Expose port
EXPOSE 3001

# Set environment to production
ENV NODE_ENV=production

# Use non-root user for security
USER node

# Start the server
CMD ["tsx", "api/server.ts"]
