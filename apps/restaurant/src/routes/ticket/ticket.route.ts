import { createRoute, z } from "@hono/zod-openapi";
import * as HttpStatusCode from "stoker/http-status-codes"
import * as HttpStatusPhrases from "stoker/http-status-phrases";
import { createErrorSchema, createMessageObjectSchema, IdUUIDParamsSchema } from "stoker/openapi/schemas";
import { jsonContent } from "stoker/openapi/helpers";
import { schema } from "@package/drizzle-restaurant";
import protect from "../../middlewares/protect";

const { ticketResponseSchema, insertTicketSchema, selectTicketSchema } = schema

export const createTicketSchema = createRoute({
    tags: ["ticket"],
    method: "post",
    path: "/ticket",
    middleware: [protect],
    request: {
        body: jsonContent(
            insertTicketSchema,
            "Create Ticket"
        ),
    },
    responses: {
        [HttpStatusCode.CREATED]: jsonContent(
            ticketResponseSchema,
            HttpStatusPhrases.CREATED
        ),
        [HttpStatusCode.UNPROCESSABLE_ENTITY]: jsonContent(
            createErrorSchema(insertTicketSchema),
            HttpStatusPhrases.UNPROCESSABLE_ENTITY
        ),
        [HttpStatusCode.BAD_REQUEST]: jsonContent(
            createMessageObjectSchema(HttpStatusPhrases.BAD_REQUEST),
            HttpStatusPhrases.BAD_REQUEST
        ),
    }
})

export const getTicketByIdSchema = createRoute({
    tags: ["ticket"],
    method: "get",
    path: "/ticket/{id}",
    middleware: [protect],
    request: {
        params: IdUUIDParamsSchema,
    },
    responses: {
        [HttpStatusCode.OK]: jsonContent(
            ticketResponseSchema,
            HttpStatusPhrases.OK
        ),
        [HttpStatusCode.NOT_FOUND]: jsonContent(
            createMessageObjectSchema(HttpStatusPhrases.NOT_FOUND),
            HttpStatusPhrases.NOT_FOUND
        ),
        [HttpStatusCode.UNPROCESSABLE_ENTITY]: jsonContent(
            createErrorSchema(IdUUIDParamsSchema),
            "Validation error"
        ),
    }
})

export const listTicketsSchema = createRoute({
    tags: ["ticket"],
    method: "get",
    path: "/tickets",
    middleware: [protect],
    responses: {
        [HttpStatusCode.OK]: jsonContent(
            z.object({
                message: z.string(),
                data: z.array(ticketResponseSchema),
            }),
            "Tickets List"
        ),
    }
})

export type CreateTicketSchema = typeof createTicketSchema
export type GetTicketByIdSchema = typeof getTicketByIdSchema
export type ListTicketsSchema = typeof listTicketsSchema