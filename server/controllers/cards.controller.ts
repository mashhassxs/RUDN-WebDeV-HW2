import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";

export async function getAll(req: Request, res: Response) {
  const cards = await cardsService.getAll();
  res.json(cards);
}

export async function create(req: Request, res: Response) {
  const { title } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "title обязателен и не может быть пустым" });
    return;
  }

  const card = await cardsService.create(title.trim());
  res.status(201).json(card);
}

export async function remove(req: Request<{ id: string }>, res: Response) {
  const deleted = await cardsService.remove(req.params.id);

  if (!deleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(200).json(deleted);
}
