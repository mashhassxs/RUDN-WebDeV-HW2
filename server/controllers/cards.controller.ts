import type { Request, Response } from "express";
import { currentUser } from "../middleware/requireAuth.ts";
import * as cardsService from "../services/cards.service.ts";

export async function getAll(req: Request, res: Response) {
  const cards = await cardsService.getAll();
  res.json(cards);
}

export async function create(req: Request, res: Response) {
  const user = currentUser(req);
  const card = await cardsService.create(req.body.title.trim(), user.id);
  res.status(201).json(card);
}

function readCardId(value: string): number | null {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

export async function remove(req: Request<{ id: string }>, res: Response) {
  const id = readCardId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "id карточки должен быть целым числом" });
    return;
  }

  const user = currentUser(req);
  const result = await cardsService.remove(id, user.id, user.role);

  if (result === "not-found") {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  if (result === "forbidden") {
    res.status(403).json({ error: "Удалять можно только свои карточки" });
    return;
  }

  res.status(204).end();
}

export async function setDone(req: Request<{ id: string }>, res: Response) {
  const id = readCardId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "id карточки должен быть целым числом" });
    return;
  }

  const card = await cardsService.setDone(id, req.body.isDone);

  if (!card) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(200).json(card);
}
