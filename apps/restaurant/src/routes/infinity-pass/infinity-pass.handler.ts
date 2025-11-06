import * as HttpStatusCode from "stoker/http-status-codes"
import { AppRouteHandler } from "../../types";
import { CreateInfinityPassSchema, GetInfinityPassByIdSchema, ListInfinityPassesSchema } from "./infinity-pass.route";
import { db, schema } from "@package/drizzle-restaurant";
import getAuthUser from "../../helpers/auth-user";

const { infinityPass, outlet } = schema

export const createInfinityPass: AppRouteHandler<CreateInfinityPassSchema> = async (c) => {
    const { commission, days, endTime, price, startTime, cuisine, liquorType, specialOffer } = c.req.valid("json");
    const { id } = c.req.valid("param");

    if (startTime > endTime) {
        return c.json({
            message: "Start time cannot be greater than end time"
        }, HttpStatusCode.BAD_REQUEST)
    }

    if (days.length > 7) {
        return c.json({
            message: "Days cannot be greater than 7"
        }, HttpStatusCode.BAD_REQUEST)
    }

    if (days.length === 0) {
        return c.json({
            message: "Days cannot be empty"
        }, HttpStatusCode.BAD_REQUEST)
    }

    const dbOutlet = await db.query.outlet.findFirst({
        where: (outlets, { eq }) => eq(outlets.id, id),
    })

    if (!dbOutlet) {
        return c.json({
            message: "Outlet not found"
        }, HttpStatusCode.NOT_FOUND)
    }

    const result = await db.transaction(async (tx) => {
        const [dbInfinityPass] = await tx.insert(infinityPass).values({
            commission,
            days,
            endTime,
            price,
            startTime,
            cuisine,
            liquorType,
            specialOffer,
        }).returning()

        await tx
            .update(outlet)
            .set({
                infinityPassId: dbInfinityPass.id
            })
        return dbInfinityPass
    })

    const response = {
        message: "Infinity Pass created",
        data: result
    }

    return c.json(response, HttpStatusCode.CREATED)
}

export const getInfinityPassById: AppRouteHandler<GetInfinityPassByIdSchema> = async (c) => {
    const { id } = c.req.valid("param");

    const outlet = await db.query.outlet.findFirst({
        where: (outlets, { eq }) => eq(outlets.id, id),
        columns: {
            id: true,
            createdAt: true,
            updatedAt: true,
            infinityPassId: true,
        },
        with: {
            infinityPass: true,
        },
    })

    if (!outlet) {
        return c.json({
            message: "Outlet not found"
        }, HttpStatusCode.NOT_FOUND)
    }

    if (!outlet.infinityPass) {
        return c.json({
            message: "Outlet does not have an infinity pass"
        }, HttpStatusCode.NOT_FOUND)
    }

    const response = {
        message: "Outlet found",
        data: {
            id: outlet.id,
            createdAt: outlet.createdAt,
            updatedAt: outlet.updatedAt,
            infinityPass: outlet.infinityPass ? outlet.infinityPass : undefined,
        }
    }

    return c.json(response, HttpStatusCode.OK)
}

export const listInfinityPasses: AppRouteHandler<ListInfinityPassesSchema> = async (c) => {
    const user = await getAuthUser(c);

    // Get all outlets owned by the user
    const userOutlets = await db.query.outlet.findMany({
        where: (outlet, { eq }) => eq(outlet.ownerId, user.id),
        columns: {
            infinityPassId: true,
        }
    });

    // Collect all unique infinity pass IDs
    const infinityPassIds = userOutlets
        .map(outlet => outlet.infinityPassId)
        .filter((id): id is string => id !== null);

    // Fetch all infinity passes
    const infinityPasses = await db.query.infinityPass.findMany({
        where: (infinityPass, { inArray }) => inArray(infinityPass.id, infinityPassIds),
    });

    const response = {
        message: "Infinity passes fetched successfully",
        data: infinityPasses
    };

    return c.json(response, HttpStatusCode.OK);
}
