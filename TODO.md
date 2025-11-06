# Backend and Frontend Integration Plan

## Information Gathered
- Frontend: VendorPlatformUI (React app) in Frontend/VendorPlatformUI, using axios for API calls to localhost:4000 (note: TODO mentioned 5000, but code has 4000; assuming 4000 is correct).
- Backend: Restaurant app in apps/restaurant, with auth, outlet, collection, infinity-pass routes.
- Auth flow: Frontend expects /auth/send-otp (POST {mobile}) and /auth/verify-otp (POST {mobile, otp}), but current routes are /send-otp and /verify-otp. Need to prefix with /auth.
- Dashboard: Fetches stats from /outlets, /collections, /infinity-passes, /tickets.
- Missing: List routes for collections, infinity-passes, tickets; management pages in frontend.
- Single org: DB managed for one org across apps.
- Focus: Restaurants (VendorPlatformUI).

## Detailed Steps
1. Update auth routes in apps/restaurant/src/routes/auth/auth.route.ts to prefix paths with /auth.
2. Check and add list routes for collections in apps/restaurant/src/routes/collection/.
3. Check and add list routes for infinity-passes in apps/restaurant/src/routes/infinity-pass/.
4. Check and add list routes for tickets in apps/restaurant/src/routes/ticket/.
5. Create OutletManagement.jsx in Frontend/VendorPlatformUI/src/pages/.
6. Create CollectionManagement.jsx in Frontend/VendorPlatformUI/src/pages/.
7. Create InfinityPassManagement.jsx in Frontend/VendorPlatformUI/src/pages/.
8. Update Frontend/VendorPlatformUI/src/services/api.js to match backend routes (e.g., /auth/send-otp).
9. Test auth flow.
10. Test dashboard stats.
11. Test management pages CRUD.
12. Run docker-compose to test end-to-end.

## Dependent Files
- apps/restaurant/src/routes/auth/auth.route.ts
- apps/restaurant/src/routes/auth/auth.handler.ts
- apps/restaurant/src/routes/outlet/outlet.route.ts
- apps/restaurant/src/routes/outlet/outlet.handler.ts
- apps/restaurant/src/routes/collection/collection.route.ts
- apps/restaurant/src/routes/collection/collection.handler.ts
- apps/restaurant/src/routes/infinity-pass/infinity-pass.route.ts
- apps/restaurant/src/routes/infinity-pass/infinity-pass.handler.ts
- apps/restaurant/src/routes/ticket/ticket.route.ts
- apps/restaurant/src/routes/ticket/ticket.handler.ts
- Frontend/VendorPlatformUI/src/pages/OutletManagement.jsx
- Frontend/VendorPlatformUI/src/pages/CollectionManagement.jsx
- Frontend/VendorPlatformUI/src/pages/InfinityPassManagement.jsx
- Frontend/VendorPlatformUI/src/services/api.js

## Followup Steps
- Troubleshoot Docker issues (e.g., check Docker Desktop, network, or run locally if needed).
- If Docker fails, run backend locally: cd apps/restaurant && pnpm dev (or npm dev if pnpm not available).
- Run frontend locally: cd Frontend/VendorPlatformUI && pnpm dev (or npm dev).
- Test auth flow: Send OTP and verify OTP via frontend.
- Test dashboard stats: Check /outlets, /collections, /infinity-passes, /tickets endpoints.
- Test management pages CRUD: OutletManagement, CollectionManagement, InfinityPassManagement.
- Ensure single org DB consistency across restaurant updates.
