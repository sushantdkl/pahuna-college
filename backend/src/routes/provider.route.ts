import { Router } from "express";
import { ProviderController } from "../controllers/provider.controller";
import { authorized } from "../middlewares/auth.middleware";
import { providerOnly } from "../middlewares/provider.middleware";

const providerRouter = Router();
const controller = new ProviderController();

providerRouter.use(authorized, providerOnly);
providerRouter.get("/overview", controller.overview);
providerRouter.get("/listings", controller.listListings);
providerRouter.post("/listings", controller.createListing);
providerRouter.patch("/listings/:id", controller.updateListing);
providerRouter.get("/reservations", controller.listReservations);
providerRouter.patch("/reservations/:id", controller.updateReservation);
providerRouter.get("/inquiries", controller.listInquiries);
providerRouter.patch("/inquiries/:id", controller.replyToInquiry);

export default providerRouter;
