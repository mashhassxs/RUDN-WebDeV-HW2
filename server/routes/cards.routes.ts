import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { requireAuth } from "../middleware/requireAuth.ts";
import { validateCardDone } from "../middleware/validateCardDone.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", cardsController.getAll);
cardsRouter.post("/", requireAuth, validateNewCard, cardsController.create);
cardsRouter.delete("/:id", requireAuth, cardsController.remove);
cardsRouter.patch("/:id", requireAuth, validateCardDone, cardsController.setDone);
