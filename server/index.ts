import cookieParser from "cookie-parser";
import express from "express";
import { authRouter } from "./routes/auth.routes.ts";
import { cardsRouter } from "./routes/cards.routes.ts";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/auth", authRouter);
app.use("/cards", cardsRouter);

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
