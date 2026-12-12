import express from "express";
import requireKey from "../middleware/requireKey.js";

const router = express.Router();

let todos = [
  { id: 1, title: "Learn Express", done: false },
  { id: 2, title: "Build Todo API", done: false },
];

let nextId = 3;

  let result = [...todos];

  if (req.query.done !== undefined) {
    result = result.filter((todo) => todo.done === (req.query.done === "true"));
  }

  res.json(result);
});


router.get("/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.json(todo);
});


router.post("/", (req, res) => {
  const { title } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTodo = {
    id: nextId++,
    title: title.trim(),
    done: false,
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});


router.patch("/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  const { title, done } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ error: "Invalid title" });
    }
    todo.title = title.trim();
  }

  if (done !== undefined) {
    if (typeof done !== "boolean") {
      return res.status(400).json({ error: "Done must be boolean" });
    }
    todo.done = done;
  }

  res.json(todo);
});

router.delete("/:id", requireKey, (req, res) => {
  const index = todos.findIndex((t) => t.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }

  todos.splice(index, 1);
  res.status(204).end();
});

export default router;
