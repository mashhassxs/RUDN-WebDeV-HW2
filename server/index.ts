import express from "express";
import * as cardsController from "./controllers/cards.controller.ts";

const app = express();

app.use(express.json());

app.get("/cards", cardsController.getAll);
app.post("/cards", cardsController.create);
app.delete("/cards/:id", cardsController.remove);

app.use((req, res) => {
  res.status(404).json({ error: `Такого пути нет: ${req.method} ${req.url}` });
});

app.use((err: Error, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Что-то сломалось на сервере" });
});

app.listen(3001, () => {
  console.log("Сервер запущен: http://localhost:3001");
});
