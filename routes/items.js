import { Router } from "express";
import { Item } from "../models/Item.js";

export const itemsRouter = Router();

// GET /api/items
itemsRouter.get("/", async (_req, res, next) => {
  try {
    const items = await Item.find().lean();
    // lean() no aplica transform, así que normalizamos manualmente:
    const normalized = items.map(({ _id, __v, ...rest }) => ({
      ...rest,
      id: _id.toString()
    }));
    res.json(normalized);
  } catch (e) { next(e); }
});

// GET /api/items/:id
itemsRouter.get("/:id", async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item.toJSON());
  } catch (e) { next(e); }
});

// POST /api/items
itemsRouter.post("/", async (req, res, next) => {
  try {
    const { name, price, quantity } = req.body;
    const created = await Item.create({ name, price, quantity });
    res.status(201).json(created.toJSON());
  } catch (e) { next(e); }
});

// PUT /api/items/:id
itemsRouter.put("/:id", async (req, res, next) => {
  try {
    const { name, price, quantity } = req.body;
    const updated = await Item.findByIdAndUpdate(
      req.params.id,
      { name, price, quantity },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated.toJSON());
  } catch (e) { next(e); }
});

// DELETE /api/items/:id
itemsRouter.delete("/:id", async (req, res, next) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.status(204).end();
  } catch (e) { next(e); }
});
