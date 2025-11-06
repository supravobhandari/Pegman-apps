import createRouter from "../../lib/create-app";

import * as handlers from "./auth.handler";
import * as routes from "./auth.route";
import { AppBindings, BaseBindings } from "../../types";

const router = createRouter<BaseBindings>()
    .openapi(routes.sendOtp, handlers.sendOtp)
    .openapi(routes.signup, handlers.signup)
    .openapi(routes.verifyOtp, handlers.verifyOtp)

export const protectedRouter = createRouter<AppBindings>()
    .openapi(routes.protectedRoute, handlers.protectedRoute);


export default router;
