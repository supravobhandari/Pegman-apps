# Setup Guide for Vendor Platform

This guide will help you set up and run the Vendor Platform application with PostgreSQL and Redis.

## Prerequisites

- Node.js (v18 or higher)
- Docker Desktop (for PostgreSQL and Redis)
- pnpm (package manager)

## Step 1: Setup Environment Variables

1. Copy the `.env.example` file to `.env`:
   ```bash
   copy .env.example .env
   ```

2. Update the `.env` file with these values:
   ```env
   RESTAURANT_DATABASE_URL=postgresql://postgres:postgres@localhost:5432/pegman_restaurant
   FLSHOP_DATABASE_URL=postgresql://postgres:postgres@localhost:5432/pegman_flshop
   REDIS_URL=redis://localhost:6379
   RESTAURANT_JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=4000
   NODE_ENV=development
   ```

## Step 2: Start PostgreSQL and Redis

### Option A: Using Docker (Recommended)

If Docker is having network issues, try these steps:

1. **Check Docker Desktop is running**
2. **Restart Docker Desktop**
3. **Try pulling images manually:**
   ```bash
   docker pull postgres:15-alpine
   docker pull redis:7-alpine
   ```

4. **Start services:**
   ```bash
   docker-compose up -d
   ```

5. **Verify services are running:**
   ```bash
   docker ps
   ```

### Option B: Manual Installation (Alternative)

If Docker continues to have issues:

#### PostgreSQL:
1. Download and install PostgreSQL from https://www.postgresql.org/download/
2. Create a database named `pegman_restaurant`
3. Update the connection string in `.env`

#### Redis:
1. Download Redis for Windows from https://github.com/microsoftarchive/redis/releases
2. Install and start Redis service
3. Default port is 6379

## Step 3: Install Dependencies

```bash
pnpm install
```

## Step 4: Run Database Migrations

```bash
cd packages/drizzle-restaurant
pnpm run db:push
cd ../..
```

## Step 5: Start the Backend Server

The backend is already running on port 4000. If you need to restart it:

```bash
cd apps/restaurant
npm run dev
```

The server should start at: http://localhost:4000

## Step 6: Start the Frontend

Open a new terminal and run:

```bash
cd Frontend/VendorPlatformUI
npm install
npm start
```

The frontend should start at: http://localhost:3000

## Step 7: Test the Application

1. **Open your browser** and go to http://localhost:3000
2. **Login Page**: You should see the login page
3. **Enter a mobile number** (e.g., 9876543210)
4. **Click "Send OTP"** - Check the backend terminal for the OTP (it will be logged)
5. **Enter the OTP** and click "Verify"
6. **Dashboard**: You should be redirected to the dashboard

## API Endpoints

### Authentication (Public)
- `POST /auth/send-otp` - Send OTP to mobile number
  ```json
  {
    "mobile": "9876543210"
  }
  ```

- `POST /auth/verify-otp` - Verify OTP and login
  ```json
  {
    "mobile": "9876543210",
    "otp": "123456"
  }
  ```

### Dashboard (Protected - requires JWT token)
- `GET /outlets` - List all outlets
- `GET /collections` - List all collections
- `GET /infinity-passes` - List all infinity passes

## Troubleshooting

### Docker Network Issues
If you see "proxyconnect tcp: dial tcp: lookup" errors:
1. Open Docker Desktop Settings
2. Go to Resources → Network
3. Disable "Use kernel networking for UDP"
4. Restart Docker Desktop
5. Try `docker-compose up -d` again

### Backend Not Starting
- Check if port 4000 is already in use
- Verify environment variables are set correctly
- Check database connection string

### Frontend Not Connecting
- Verify backend is running on port 4000
- Check `Frontend/VendorPlatformUI/src/services/api.js` has correct URL
- Clear browser cache and localStorage

### Database Connection Errors
- Verify PostgreSQL is running
- Check connection string in `.env`
- Ensure database `pegman_restaurant` exists

### Redis Connection Errors
- Verify Redis is running on port 6379
- Check Redis URL in `.env`

## Quick Commands

```bash
# Check if services are running
docker ps

# View service logs
docker-compose logs -f

# Stop services
docker-compose down

# Restart services
docker-compose restart

# View backend logs
cd apps/restaurant && npm run dev

# View frontend logs
cd Frontend/VendorPlatformUI && npm start
```

## Testing Checklist

- [ ] PostgreSQL is running
- [ ] Redis is running
- [ ] Backend server is running on port 4000
- [ ] Frontend is running on port 3000
- [ ] Can send OTP
- [ ] Can verify OTP and login
- [ ] Can view dashboard
- [ ] Can see outlets, collections, and infinity passes

## Support

If you encounter any issues, check:
1. All services are running
2. Environment variables are correct
3. No port conflicts
4. Database migrations are applied
