import { createRoute, z } from "@hono/zod-openapi";
import * as HttpStatusCode from "stoker/http-status-codes"
import { createErrorSchema, createMessageObjectSchema, } from "stoker/openapi/schemas";
import * as HttpStatusPhrases from "stoker/http-status-phrases";
import { jsonContent } from "stoker/openapi/helpers";
import { schema } from "@package/drizzle-restaurant";
import protect from "../../middlewares/protect";

const { ownerOtpSchema, selectOtpSchema, ownerResponseSchema } = schema

// Send OTP
export const sendOtp = createRoute({
    tags: ["auth"],
    path: "/auth/send-otp",
    method: "post",
    request: {
        body: jsonContent(
            z.object({
                mobile: z.string().min(10).max(10)
            }),
            "Send OTP request"
        ),
    },
    responses: {
        [HttpStatusCode.OK]: jsonContent(
            createMessageObjectSchema("OTP sent successfully"),
            "OTP sent successfully"
        ),
        [HttpStatusCode.UNPROCESSABLE_ENTITY]: jsonContent(
            createErrorSchema(
                z.object({
                    mobile: z.string().min(10).max(10),
                })
            ),
            "Validation error",
        ),
    }
})

// Owner signup
export const signup = createRoute({
    tags: ["auth"],
    path: "/signup",
    method: "post",
    request: {
        body: jsonContent(selectOtpSchema, "Sign up request"),

    },
    responses: {
        [HttpStatusCode.CREATED]: jsonContent(
            ownerResponseSchema,
            "Sign up success"
        ),
        [HttpStatusCode.UNPROCESSABLE_ENTITY]: jsonContent(
            createErrorSchema(ownerOtpSchema),
            "Validation error",
        ),
        [HttpStatusCode.BAD_REQUEST]: jsonContent(
            createMessageObjectSchema("Otp is invalid"),
            "Otp error",
        ),
        [HttpStatusCode.CONFLICT]: jsonContent(
            createMessageObjectSchema("User already exists"),
            HttpStatusPhrases.CONFLICT,
        ),
    }
})

// Verify OTP
export const verifyOtp = createRoute({
    tags: ["auth"],
    path: "/auth/verify-otp",
    method: "post",
    request: {
        body: jsonContent(
            z.object({
                mobile: z.string().min(10).max(10),
                otp: z.string().min(6).max(6)
            }),
            "Verify OTP request"
        ),
    },
    responses: {
        [HttpStatusCode.OK]: jsonContent(
            ownerResponseSchema,
            "Login success"
        ),
        [HttpStatusCode.UNPROCESSABLE_ENTITY]: jsonContent(
            createErrorSchema(
                z.object({
                    mobile: z.string().min(10).max(10),
                    otp: z.string().min(6).max(6)
                })
            ),
            "Validation error",
        ),
        [HttpStatusCode.BAD_REQUEST]: jsonContent(
            createMessageObjectSchema("Invalid OTP"),
            "OTP error",
        ),
        [HttpStatusCode.NOT_FOUND]: jsonContent(
            createMessageObjectSchema("User not found"),
            HttpStatusPhrases.NOT_FOUND,
        )
    }
})

export const protectedRoute = createRoute({
    tags: ["auth"],
    path: "/protected",
    middleware: [protect],
    method: "get",
    responses: {
        200: {
            description: "Protected route",
            content: {
                "application/json": {
                    schema: z.string(),
                },
            },
        }

    }
})

export type SignupRoute = typeof signup;
export type SendOtpRoute = typeof sendOtp;
export type VerifyOtpRoute = typeof verifyOtp;
export type ProtectedRoute = typeof protectedRoute;
