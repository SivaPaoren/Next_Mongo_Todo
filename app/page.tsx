"use client";

import { useEffect, useState } from "react";

type Todo = { _id: string; title: string; isDone: boolean };

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  async function loadTodos() {
    const res = await fetch("/api/todos", { cache: "no-store" });
    const data: Todo[] = await res.json();
    setTodos(data);
  }

  useEffect(() => {
    loadTodos();
  }, []);

  async function addTodo(e: React.FormEvent) {
    e.preventDefault();
    const name = title.trim();
    if (!name) return;
    await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: name }),
    });
    setTitle("");
    await loadTodos();
  }

  async function toggle(id: string, isDone: boolean) {
    await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isDone: !isDone }),
    });
    await loadTodos();
  }

  async function remove(id: string) {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    await loadTodos();
  }

  return (
    <main style={{ maxWidth: 640, margin: "32px auto", padding: 16 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Todo List</h1>

      <form onSubmit={addTodo} style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <input
          placeholder="New todo..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: 1, padding: "10px 12px", border: "1px solid #ccc", borderRadius: 8 }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 14px",
            borderRadius: 8,
            border: "none",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
        {todos.map((t) => (
          <li
            key={t._id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              padding: "10px 12px",
            }}
          >
            <span
              onClick={() => toggle(t._id, t.isDone)}
              style={{
                cursor: "pointer",
                textDecoration: t.isDone ? "line-through" : "none",
                color: t.isDone ? "#6b7280" : "inherit",
              }}
              title="Toggle complete"
            >
              {t.title}
            </span>
            <button
              onClick={() => remove(t._id)}
              style={{ background: "transparent", border: "none", color: "#ef4444", cursor: "pointer" }}
              title="Delete"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
