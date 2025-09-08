import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";
import { itemsRouter } from "./routes/items.js";

const app = express();

app.use(cors());                 // habilita CORS para clientes (Android)
app.use(express.json());         // parsea JSON
app.use(morgan("dev"));          // logs

app.get("/", (_req, res) => res.json({ ok: true, service: "simple-crud-api" }));
app.use("/api/items", itemsRouter);

// Manejo de errores
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal error" });
});

const PORT = process.env.PORT || 8080;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI).then(() => {
  console.log("Mongo connected");
  app.listen(PORT, () => {
    console.log(`API running on :${PORT}`);
  });
}).catch(err => {
  console.error("Mongo connection error:", err);
  process.exit(1);
});
