const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(express.json());
app.use(cors());

// first route (get)
app.get("/", (req, res) => {
  res.send("My backend is working");
});

// JSON response
app.get("/JSON", (req, res) => {
  res.json({
    message: "API is working",
    status: "success",
  });
});

// POST route
app.post("/test", (req, res) => {
  console.log(req.body); //see data from client

  res.json({
    message: "POST received",
    data: req.body,
  });
});

// // todos
// let todos = [];

// // add todo
// app.post("/todos", (req, res) => {
//   const { text } = req.body;

//   if (!text) {
//     return res.status(400).json({ message: "Text is required" });
//   }

//   const newTodo = {
//     id: Date.now(),
//     text: text,
//   };

//   todos.push(newTodo);

//   res.status(201).json(newTodo);
// });

// // get todos (see data)
// app.get("/todos", (req, res) => {
//   res.json(todos);
// });

// // delete todo
// app.delete("/todos/:id", (req, res) => {
//   const id = parseInt(req.params.id);

//   console.log("Incoming ID:", id);
//   console.log("Todos before delete:", todos);

//   const index = todos.findIndex((t) => t.id === id);

//   console.log("Index found:", index);

//   if (index === -1) {
//     return res.status(404).json({ message: "Todo not found" });
//   }

//   const deleted = todos.splice(index, 1);

//   console.log("Todos after delete:", todos);

//   res.json({
//     message: "Todo deleted",
//     data: deleted[0],
//   });
// });

// // PUT (update)
// app.put("/todos/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const { text } = req.body;

//   const todo = todos.find((t) => t.id === id);

//   if (!todo) {
//     return res.status(404).json({ message: "Todo not found" });
//   }

//   if (!text) {
//     return res.status(400).json({ message: "Text is required" });
//   }

//   todo.text = text;
//   res.json({
//     message: "Todo updateed",
//     data: todo,
//   });
// });

// sqlLite

// ===== GET TODOS =====
app.get("/todos", (req, res) => {
  const todos = db.prepare("SELECT * FROM todos").all();
  res.json(todos);
});

// ===== ADD TODO =====
app.post("/todos", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ message: "Text is required" });
  }

  const result = db.prepare("INSERT INTO todos (text) VALUES (?)").run(text);

  const newTodo = {
    id: result.lastInsertRowid,
    text,
  };

  res.status(201).json(newTodo);
});

// ===== DELETE TODO =====
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const todo = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  db.prepare("DELETE FROM todos WHERE id = ?").run(id);

  res.json({
    message: "Todo deleted",
    data: todo,
  });
});

// ===== UPDATE TODO =====
app.put("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { text } = req.body;

  const todo = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  db.prepare("UPDATE todos SET text = ? WHERE id = ?").run(text, id);

  res.json({
    message: "Todo updated",
    data: { id, text },
  });
});

// mongoDB

// // GET todos
// app.get("/todos", async (req, res) => {
//   const todos = await Todo.find();
//   res.json(todos);
// });

// // POST todo
// app.post("/todos", async (req, res) => {
//   const { text } = req.body;

//   if (!text) {
//     return res.status(400).json({ message: "Text required" });
//   }

//   const newTodo = new Todo({ text });
//   await newTodo.save();

//   res.status(201).json(newTodo);
// });

// // DELETE todo
// app.delete("/todos/:id", async (req, res) => {
//   const { id } = req.params;

//   const todo = await Todo.findByIdAndDelete(id);

//   if (!todo) {
//     return res.status(404).json({ message: "Todo not found" });
//   }

//   res.json({ message: "Deleted", data: todo });
// });

// // UPDATE todo
// app.put("/todos/:id", async (req, res) => {
//   const { id } = req.params;
//   const { text, done } = req.body;

//   const updated = await Todo.findByIdAndUpdate(
//     id,
//     { text, done },
//     { new: true },
//   );

//   if (!updated) {
//     return res.status(404).json({ message: "Todo not found" });
//   }

//   res.json({ message: "Updated", data: updated });
// });

// ===== START SERVER =====
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
