# Frontend Deployment Guide

## Prerequisites
- Node.js (v18+)
- npm (v9+)
- A target static hosting environment (Vercel, AWS S3/CloudFront, Netlify)

## Build Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Ensure `.env.production` is populated with the correct API and WebSocket URLs:
   ```env
   VITE_API_URL=https://api.exportease.example.com
   VITE_WS_URL=wss://api.exportease.example.com/ws
   ```

3. **Production Build**
   ```bash
   npm run build
   ```
   This will run `tsc` (TypeScript compiler) and `vite build`.
   The output bundle will be placed in the `dist/` directory.

4. **Preview Build Locally**
   ```bash
   npm run preview
   ```
   This serves the `dist/` folder on `http://localhost:4173` to verify production optimizations (code splitting, lazy loading).

## Deployment Targets

### Vercel / Netlify
1. Connect the repository.
2. Set the build command to `npm run build`.
3. Set the output directory to `dist`.
4. Ensure rewrite rules are configured for SPA routing (redirect all paths to `index.html`).

### Docker / Nginx
If containerizing the frontend:
```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
# Copy custom nginx config to handle SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```
