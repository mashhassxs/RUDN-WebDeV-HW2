import type { NextFunction, Request, Response } from "express";

export function validateCardListQuery(req: Request, res: Response, next: NextFunction) {
  const { hideDone } = req.query;

  if (hideDone === undefined || hideDone === "true" || hideDone === "false") {
    next();
    return;
  }

  res.status(400).json({ error: "hideDone должен быть true или false" });
}
