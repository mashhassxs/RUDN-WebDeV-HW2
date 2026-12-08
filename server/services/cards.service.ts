import type { Card } from "../types/card.ts";
import * as cardsRepository from "../repositories/cards.repository.ts";

// Временно, до темы 6: пока входа нет, все карточки создаёт один и тот же пользователь.
// Это id пользователя из seed.sql — после npm run db:reset он всегда равен 1.
const CURRENT_USER_ID = 1;

export async function getAll(): Promise<Card[]> {
  return cardsRepository.findAll();
}

export async function create(title: string): Promise<Card> {
  return cardsRepository.insert(title, CURRENT_USER_ID);
}

function toCardId(id: string): number | null {
  const value = Number(id);
  if (!Number.isInteger(value) || value <= 0) {
    return null;
  }
  return value;
}

export async function remove(id: string): Promise<Card | null> {
  const cardId = toCardId(id);
  if (cardId === null) {
    return null;
  }
  return cardsRepository.deleteById(cardId);
}

export async function setDone(id: string, isDone: boolean): Promise<Card | null> {
  const cardId = toCardId(id);
  if (cardId === null) {
    return null;
  }
  return cardsRepository.setDone(cardId, isDone);
}
