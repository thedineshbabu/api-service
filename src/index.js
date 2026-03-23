import express from "express";
import { fileURLToPath } from "node:url";

const app = express();

// Intentional: express.json() is missing — POST /api/users will not parse JSON body.

export let users = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Carol", email: "carol@example.com" },
];

let nextId = 4;

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/users", (_req, res) => {
  res.json(users);
});

app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);
  // Intentional: always 404 behavior missing — still returns 200
  res.status(200).json(user ?? {});
});

app.post("/api/users", (req, res) => {
  // Intentional: no validation on name/email
  const { name, email } = req.body;
  const user = { id: nextId++, name, email };
  users.push(user);
  res.status(201).json(user);
});

// Intentional: no error-handling middleware, no CORS

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  app.listen(4000, () => {
    console.log("api-service listening on http://localhost:4000");
  });
}

export default app;
