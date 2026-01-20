
# FROM node:18-alpine

# WORKDIR /app

# # Copy package files
# COPY backend/package*.json ./

# # Install dependencies
# RUN npm install --only=production

# # Copy source code
# COPY backend/ ./

# # Expose port
# EXPOSE 3000

# # Health check
# HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
#   CMD node -e "fetch('http://localhost:3000/health').then(r=>process.exit(r.ok?0:1)).catch(e=>process.exit(1))"

# # Start application
# CMD ["node", "server.js"]

# FROM node:18-alpine
# WORKDIR /app
# COPY package*.json ./
# RUN npm install
# COPY . .
# EXPOSE 3000
# CMD ["node", "server.js"]
# Stage 1: Builder
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install ALL dependencies (รวม devDependencies เพื่อ build)
RUN npm ci

# Copy source code
COPY . .

# Build frontend (ถ้ามี)
RUN npm run build

# Stage 2: Production
FROM node:18-alpine

WORKDIR /app

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Copy เฉพาะไฟล์ที่จำเป็นจาก stage แรก
COPY --from=builder --chown=nodejs:nodejs /app ./

# ติดตั้งเฉพาะ production dependencies รอบสุดท้าย
RUN npm ci --only=production

# Create logs directory with proper permissions
RUN mkdir -p logs && chown -R nodejs:nodejs logs

# Switch to non-root user
USER nodejs

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/health || exit 1

# Expose port
EXPOSE 3000

# Start application
CMD ["node", "server.js"]
