# Quick Start Guide - Vendor Platform

## Current Status
✅ Backend is already running on http://localhost:4000
✅ Frontend API configuration updated to point to port 4000
✅ All backend routes are implemented and ready

## What You Need to Do

### Step 1: Fix Docker Network Issue

Docker is having network connectivity issues. Try these solutions:

**Solution 1: Restart Docker Desktop**
1. Close Docker Desktop completely
2. Open Docker Desktop again
3. Wait for it to fully start
4. Run: `docker-compose up -d`

**Solution 2: Configure Docker Proxy Settings**
1. Open Docker Desktop
2. Go to Settings → Resources → Proxies
3. Disable any proxy settings if enabled
4. Click "Apply & Restart"
5. Run: `docker-compose up -d`

**Solution 3: Pull Images Manually**
```bash
docker pull postgres:15-alpine
docker pull redis:7-alpine
docker-compose up -d
```

### Step 2: Create .env File

Create a `.env` file in the root directory with this content:

```env
RESTAURANT_DATABASE_URL=postgresql://postgres:postgres@localhost:5432/pegman_restaurant
FLSHOP_DATABASE_URL=postgresql://postgres:postgres@localhost:5432/pegman_flshop
REDIS_URL=redis://localhost:6379
RESTAURANT_JWT_SECRET=your-super-secret-jwt-key-change-this
PORT=4000
NODE_ENV=development
```

### Step 3: Verify Services are Running

```bash
docker ps
```

You should see:
- pegman-postgres (port 5432)
- pegman-redis (port 6379)

### Step 4: Run Database Migrations

```bash
cd packages/drizzle-restaurant
pnpm run drizzle:push
cd ../..
```

### Step 5: Restart Backend (if needed)

The backend is already running, but if you need to restart:

```bash
# Stop current terminal (Ctrl+C)
cd apps/restaurant
npm run dev
```

### Step 6: Start Frontend

Open a NEW terminal window:

```bash
cd Frontend/VendorPlatformUI
npm install
npm start
```

Frontend will open at: http://localhost:3000

## Testing the Application

1. **Open Browser**: Go to http://localhost:3000
2. **Login Page**: Enter mobile number (e.g., 9876543210)
3. **Send OTP**: Click "Send OTP" button
4. **Check Backend Terminal**: You'll see the OTP logged in the backend terminal
5. **Enter OTP**: Copy the OTP from backend logs and paste it
6. **Verify**: Click "Verify OTP"
7. **Dashboard**: You should see the dashboard with outlets, collections, and infinity passes

## Important Notes

### OTP for Testing
Since this is development mode, the OTP will be logged in the backend terminal. Look for:
```
OTP for mobile 9876543210: 123456
```

### First Time Login
When you verify OTP for the first time:
- A new user account will be automatically created
- You'll receive a JWT token
- You'll be redirected to the dashboard

### Dashboard Data
The dashboard will show:
- **Outlets**: 0 (initially empty)
- **Collections**: 0 (initially empty)  
- **Infinity Passes**: 0 (initially empty)

To add data, you'll need to use the API endpoints or create them through the application.

## Troubleshooting

### "Cannot connect to database"
- Verify PostgreSQL container is running: `docker ps`
- Check .env file has correct DATABASE_URL
- Restart backend server

### "Cannot connect to Redis"
- Verify Redis container is running: `docker ps`
- Check .env file has correct REDIS_URL
- Restart backend server

### "Network Error" in Frontend
- Verify backend is running on port 4000
- Check browser console for errors
- Verify API_BASE_URL in `Frontend/VendorPlatformUI/src/services/api.js` is `http://localhost:4000`

### Docker Won't Start
If Docker continues to fail, you can install PostgreSQL and Redis locally:

**PostgreSQL:**
- Download from: https://www.postgresql.org/download/windows/
- Install and create database: `pegman_restaurant`
- Update .env with your connection string

**Redis:**
- Download from: https://github.com/microsoftarchive/redis/releases
- Install and start service
- Default port 6379 should work

## API Endpoints Reference

### Public Endpoints
- `POST /auth/send-otp` - Send OTP
- `POST /auth/verify-otp` - Verify OTP and login

### Protected Endpoints (require JWT token)
- `GET /outlets` - List outlets
- `GET /collections` - List collections
- `GET /infinity-passes` - List infinity passes

## Next Steps After Setup

1. Test login flow
2. Create test data using API
3. Verify dashboard displays data correctly
4. Test all features

## Need Help?

Check the logs:
- **Backend logs**: Already visible in your terminal
- **Frontend logs**: Will appear in the new terminal
- **Docker logs**: `docker-compose logs -f`
