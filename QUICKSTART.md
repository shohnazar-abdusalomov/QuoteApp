# Quick Start Guide

Get the Quotes Platform running on your local machine in minutes!

## Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org))
- **PostgreSQL** 15+ ([Download](https://www.postgresql.org/download/))
- **Git** ([Download](https://git-scm.com))

## Quick Setup (Recommended)

### Windows Users

1. Double-click `start.bat`
2. Follow the prompts
3. Open http://localhost:5173 in your browser

### Mac/Linux Users

1. Open terminal in project directory
2. Run: `chmod +x start.sh && ./start.sh`
3. Open http://localhost:5173 in your browser

## Manual Setup

### Step 1: Database Setup

```bash
# Create database
createdb quotes_db

# Or using psql
psql -U postgres
CREATE DATABASE quotes_db;
\q
```

### Step 2: Backend Setup

```bash
cd backend

# Copy environment file
cp .env.example .env

# Edit .env with your database credentials
# DATABASE_URL=postgresql://username:password@localhost:5432/quotes_db

# Install dependencies
npm install

# Run migrations
npm run migrate

# Start backend server
npm run dev
```

Backend will run on: http://localhost:5000

### Step 3: Frontend Setup

```bash
cd frontend

# Copy environment file
cp .env.example .env

# Install dependencies
npm install

# Start frontend server
npm run dev
```

Frontend will run on: http://localhost:5173

## Verify Installation

1. **Backend Health Check**: http://localhost:5000/api/health
2. **Frontend**: http://localhost:5173
3. **Register**: Create a new account
4. **Login**: Sign in with your credentials
5. **Add Quote**: Create your first quote

## Default Ports

| Service  | Port | URL                    |
|----------|------|------------------------|
| Backend  | 5000 | http://localhost:5000  |
| Frontend | 5173 | http://localhost:5173  |
| Database | 5432 | postgresql://localhost:5432 |

## Environment Variables

### Backend (.env)

```env
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/quotes_db
JWT_SECRET=your-secret-key-change-this
JWT_REFRESH_SECRET=your-refresh-secret-change-this
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

## Troubleshooting

### Database Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solution**: Ensure PostgreSQL is running and credentials are correct in `.env`

### Port Already in Use

```
Error: listen EADDRINUSE :::5000
```

**Solution**: Change PORT in `.env` or stop the process using that port

```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Module Not Found Errors

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Build Errors

```bash
# Clean build directory
rm -rf dist

# Rebuild
npm run build
```

## Development Commands

### Backend

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run migrate  # Run database migrations
npm test         # Run tests
```

### Frontend

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm test         # Run tests
```

## Next Steps

1. Read the [README.md](README.md) for detailed documentation
2. Check [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
3. Explore the API endpoints
4. Customize the UI to your liking
5. Add new features

## Support

- **Issues**: Create an issue on GitHub
- **Documentation**: Check README.md and DEPLOYMENT.md
- **API Health**: http://localhost:5000/api/health

---

**Happy Coding! 🚀**
