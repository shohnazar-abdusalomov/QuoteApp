# Deployment Guide - Quotes Platform

This guide covers deploying the Quotes Platform to production using Docker, Render (backend), and Netlify (frontend).

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Docker Deployment](#docker-deployment)
4. [Render Deployment (Backend)](#render-deployment-backend)
5. [Netlify Deployment (Frontend)](#netlify-deployment-frontend)
6. [Database Setup](#database-setup)
7. [CI/CD Pipeline](#cicd-pipeline)
8. [Monitoring](#monitoring)

---

## Prerequisites

- Docker & Docker Compose
- Node.js 18+
- PostgreSQL 15+
- Git
- Render account (for backend)
- Netlify account (for frontend)

---

## Environment Setup

### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Server
NODE_ENV=production
PORT=5000

# Database
DATABASE_URL=postgresql://username:password@host:5432/database

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# CORS
CORS_ORIGIN=https://your-frontend-domain.com

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

### Frontend Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_API_URL=https://your-backend-domain.com/api
```

---

## Docker Deployment

### Local Development with Docker

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild and start
docker-compose up -d --build
```

### Production Docker Build

```bash
# Build backend
cd backend
docker build -t quotes-backend .

# Build frontend
cd frontend
docker build -t quotes-frontend .

# Run with docker-compose
docker-compose -f docker-compose.prod.yml up -d
```

---

## Render Deployment (Backend)

### Step 1: Create PostgreSQL Database

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New" → "PostgreSQL"
3. Configure:
   - **Name**: `quotes-database`
   - **Database**: `quotes_db`
   - **User**: `quotes_user`
   - **Region**: Choose closest to your users
   - **Plan**: Free (or paid for production)
4. Click "Create Database"
5. Copy the **Internal Database URL**

### Step 2: Create Web Service

1. Click "New" → "Web Service"
2. Connect your GitHub repository
3. Configure:
   - **Name**: `quotes-backend`
   - **Region**: Same as database
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid for production)

### Step 3: Environment Variables

Add these environment variables in Render:

```
NODE_ENV=production
PORT=5000
DATABASE_URL=<your-render-postgres-url>
JWT_SECRET=<generate-strong-secret>
JWT_REFRESH_SECRET=<generate-strong-secret>
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
CORS_ORIGIN=https://your-frontend-domain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

### Step 4: Deploy

1. Click "Create Web Service"
2. Wait for build and deployment
3. Your API will be available at: `https://quotes-backend.onrender.com`

---

## Netlify Deployment (Frontend)

### Step 1: Build Settings

1. Go to [Netlify Dashboard](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub repository
4. Configure:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`

### Step 2: Environment Variables

Add in Netlify:

```
VITE_API_URL=https://your-backend-domain.com/api
```

### Step 3: Deploy

1. Click "Deploy site"
2. Your site will be available at: `https://your-site-name.netlify.app`

### Step 4: Custom Domain (Optional)

1. Go to "Domain settings"
2. Add your custom domain
3. Configure DNS records as instructed

---

## Database Setup

### Run Migrations

After deploying the backend, run migrations:

```bash
# Using Render Shell
# Go to your backend service → Shell
npm run migrate

# Or using direct connection
psql "your-database-url" -f backend/src/config/init.sql
```

### Seed Data (Optional)

```bash
npm run seed
```

---

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Quotes Platform

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install Backend Dependencies
        run: cd backend && npm ci
      
      - name: Run Backend Tests
        run: cd backend && npm test
      
      - name: Install Frontend Dependencies
        run: cd frontend && npm ci
      
      - name: Run Frontend Tests
        run: cd frontend && npm test

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Render
        uses: johnbeynon/render-deploy-action@v1.0.0
        with:
          service-id: ${{ secrets.RENDER_SERVICE_ID }}
          api-key: ${{ secrets.RENDER_API_KEY }}

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v2.0
        with:
          publish-dir: './frontend/dist'
          production-branch: main
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

---

## Monitoring

### Health Checks

- Backend: `GET /api/health`
- Frontend: `GET /health`

### Logging

- Backend logs: Render Dashboard → Logs
- Frontend logs: Netlify Dashboard → Functions → Logs

### Performance Monitoring

Consider adding:
- **Sentry** for error tracking
- **Google Analytics** for user analytics
- **Lighthouse** for performance audits

---

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure `CORS_ORIGIN` matches your frontend URL exactly
   - Check for trailing slashes

2. **Database Connection Failed**
   - Verify `DATABASE_URL` is correct
   - Check if database is running
   - Ensure IP is whitelisted (if required)

3. **Build Failures**
   - Check Node.js version (18+)
   - Clear npm cache: `npm cache clean --force`
   - Delete `node_modules` and reinstall

4. **Environment Variables Not Loading**
   - Ensure `.env` file is in correct directory
   - Restart the service after adding variables
   - Check for typos in variable names

### Support

For issues, check:
- Render Documentation: https://render.com/docs
- Netlify Documentation: https://docs.netlify.com
- Project README: `README.md`

---

## Security Checklist

- [ ] Strong JWT secrets (min 32 characters)
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Input validation active
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CSRF protection
- [ ] Security headers set
- [ ] Dependencies updated

---

## Performance Optimization

- [ ] Enable gzip compression
- [ ] Set cache headers
- [ ] Optimize images
- [ ] Lazy load components
- [ ] Database indexing
- [ ] Connection pooling
- [ ] CDN for static assets

---

## Backup Strategy

### Database Backups

```bash
# Manual backup
pg_dump "your-database-url" > backup.sql

# Automated backups (Render)
# Render automatically backs up PostgreSQL databases
```

### Code Backups

- GitHub repository (primary)
- Regular commits
- Tagged releases

---

## Scaling Considerations

### Horizontal Scaling

- **Backend**: Add more instances behind load balancer
- **Database**: Use read replicas
- **Frontend**: CDN for static assets

### Vertical Scaling

- Upgrade Render plan for more CPU/RAM
- Optimize database queries
- Implement caching (Redis)

---

## Cost Optimization

### Free Tier Limits

- **Render**: 750 hours/month free
- **Netlify**: 100GB bandwidth/month free
- **PostgreSQL**: 1GB storage free

### Paid Plans

Consider upgrading when:
- Traffic exceeds free tier limits
- Need custom domains
- Require higher uptime SLA
- Need more storage/bandwidth

---

## Next Steps

1. Set up monitoring and alerting
2. Implement automated testing
3. Add performance monitoring
4. Set up staging environment
5. Implement blue-green deployments
6. Add load testing
7. Implement caching layer
8. Set up log aggregation

---

**Last Updated**: 2024
**Version**: 1.0.0
