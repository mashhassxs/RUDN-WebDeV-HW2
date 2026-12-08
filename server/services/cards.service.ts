import type { Card } from "../types/card.ts";
import * as cardsRepository from "../repositories/cards.repository.ts";

export async function getAll(): Promise<Card[]> {
  return cardsRepository.findAll();
}

export async function create(title: string, ownerId: number): Promise<Card> {
  return cardsRepository.insert(title, ownerId);
}

export async function remove(id: number): Promise<Card | null> {
  return cardsRepository.deleteById(id);
}

export async function setDone(id: number, isDone: boolean): Promise<Card | null> {
  return cardsRepository.setDone(id, isDone);
}
