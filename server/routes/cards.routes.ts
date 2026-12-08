import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { validateCardDone } from "../middleware/validateCardDone.ts";
import { validateCardListQuery } from "../middleware/validateCardListQuery.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", validateCardListQuery, cardsController.getAll);
cardsRouter.post("/", validateNewCard, cardsController.create);
cardsRouter.delete("/:id", cardsController.remove);
cardsRouter.patch("/:id", validateCardDone, cardsController.setDone);
