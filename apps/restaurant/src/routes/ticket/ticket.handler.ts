import * as HttpStatusCode from "stoker/http-status-codes"
import { eq } from "drizzle-orm";
import { AppRouteHandler } from "../../types";
import { schema, db } from "@package/drizzle-restaurant";
import { CreateTicketSchema, GetTicketByIdSchema, ListTicketsSchema } from "./ticket.route";
import getAuthUser from "../../helpers/auth-user";

const { ticket, ticketItem } = schema

export const createTicket: AppRouteHandler<CreateTicketSchema> = async (c) => {
    const { userId, type, collectionId, isExpired, bookingDate } = c.req.valid("json");

    const [ticketData] = await db.insert(ticket).values({
        userId,
        type,
        collectionId,
        isExpired,
        bookingDate
    }).returning();

    const response = {
        message: "Ticket created successfully",
        data: ticketData
    }

    return c.json(response, HttpStatusCode.CREATED);
}

export const getTicketById: AppRouteHandler<GetTicketByIdSchema> = async (c) => {
    const { id } = c.req.valid("param");

    const ticketData = await db.query.ticket.findFirst({
        where: (ticket, { eq }) => eq(ticket.id, id),
        with: {
            items: true,
            user: true
        }
    });

    if (!ticketData) {
        return c.json({ message: "Ticket not found" }, HttpStatusCode.NOT_FOUND);
    }

    const response = {
        message: "Ticket fetched successfully",
        data: ticketData
    };

    return c.json(response, HttpStatusCode.OK);
};

export const listTickets: AppRouteHandler<ListTicketsSchema> = async (c) => {
    const user = await getAuthUser(c);

    const tickets = await db.query.ticket.findMany({
        where: (ticket, { eq }) => eq(ticket.userId, user.id),
        with: {
            items: true,
            user: true
        }
    });

    const response = {
        message: "Tickets fetched successfully",
        data: tickets
    };

    return c.json(response, HttpStatusCode.OK);
};
