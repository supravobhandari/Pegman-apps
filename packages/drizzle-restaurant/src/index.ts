import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';
import env from '@package/env';

const pool = new Pool({
    host: env.RESTAURANT_PGHOST,
    port: env.RESTAURANT_PGPORT,
    user: env.RESTAURANT_PGUSER,
    password: env.RESTAURANT_PGPASSWORD,
    database: env.RESTAURANT_PGDATABASE,
    ssl: {
        rejectUnauthorized: true,
    },
    // ssl: false
});

export const db = drizzle(pool, {
    schema
});

// export * as drizzle from 'drizzle-orm';
export * as schema from './schema';