import createRouter from "../../lib/create-app";

import * as handlers from "./ticket.handler";
import * as routes from "./ticket.route";
import { AppBindings } from "../../types";

const router = createRouter<AppBindings>()
    .openapi(routes.createTicket, handlers.createTicket)
    .openapi(routes.getTicketById, handlers.getTicketById)
    .openapi(routes.listTickets, handlers.listTickets);

export default router;
