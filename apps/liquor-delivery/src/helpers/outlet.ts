import { eq } from "drizzle-orm";
import { db } from "@package/drizzle-flshop";
import { schema } from "@package/drizzle-flshop";

const { outletTiming } = schema;

export const timingReset = async () => {
    try {
        const outletTimingData = await db.update(outletTiming).set({ isOpen: true }).where(eq(outletTiming.isOpen, false)).returning();

        if (outletTimingData) {
            console.log("Outlet timing reset successfully")
        }
    } catch (err) {
        console.log("Error in timingReset", err)
    }

}