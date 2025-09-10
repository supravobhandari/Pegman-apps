import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';
import env from "@package/env"

const pool = new Pool({
    host: env.FLSHOP_PGHOST,
    port: env.FLSHOP_PGPORT,
    user: env.FLSHOP_PGUSER,
    password: env.FLSHOP_PGPASSWORD,
    database: env.FLSHOP_PGDATABASE,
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