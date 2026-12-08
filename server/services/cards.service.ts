import type { Card } from "../types/card.ts";
import type { Role } from "../types/user.ts";
import * as cardsRepository from "../repositories/cards.repository.ts";

export async function getAll(): Promise<Card[]> {
  return cardsRepository.findAll();
}

export async function create(title: string, ownerId: number): Promise<Card> {
  return cardsRepository.insert(title, ownerId);
}

export type RemoveResult = "ok" | "not-found" | "forbidden";

export async function remove(cardId: number, userId: number, role: Role): Promise<RemoveResult> {
  const card = await cardsRepository.findById(cardId);

  if (card === null) {
    return "not-found";
  }

  const isOwner = card.ownerId === userId;
  const isModerator = role === "moderator";

  if (!isOwner && !isModerator) {
    return "forbidden";
  }

  await cardsRepository.deleteById(cardId);

  return "ok";
}

export async function setDone(id: number, isDone: boolean): Promise<Card | null> {
  return cardsRepository.setDone(id, isDone);
}
