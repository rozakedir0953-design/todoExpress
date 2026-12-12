import express from "express";
import todoRouter from "./routes/todos.js";
import logger from "./middleware/logger.js";

const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({ message: "Todo API is running" });
});

app.use("/todos", todoRouter);

app.get("/boom", (req, res, next) => {
  next(new Error("Something broke"));
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Todo API listening on http://localhost:${PORT}`);
});
