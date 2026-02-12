"use client";

import { FormEvent, useState } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
  createdAt: number;
  completedAt: number | null;
};

const initialTodos: Todo[] = [
  {
    id: 1,
    text: "早上 9 点前完成日报",
    done: false,
    createdAt: Date.now() - 3000,
    completedAt: null,
  },
  {
    id: 2,
    text: "整理下一周任务优先级",
    done: false,
    createdAt: Date.now() - 2000,
    completedAt: null,
  },
  {
    id: 3,
    text: "晚上散步 30 分钟",
    done: false,
    createdAt: Date.now() - 1000,
    completedAt: null,
  },
];

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [inputValue, setInputValue] = useState("");

  const handleAddTodo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = inputValue.trim();
    if (!text) return;

    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        text,
        done: false,
        createdAt: Date.now(),
        completedAt: null,
      },
    ]);
    setInputValue("");
  };

  const handleToggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              done: !todo.done,
              completedAt: todo.done ? null : Date.now(),
            }
          : todo,
      ),
    );
  };

  const handleDeleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const pendingTodos = todos
    .filter((todo) => !todo.done)
    .sort((a, b) => b.createdAt - a.createdAt);
  const completedTodos = todos
    .filter((todo) => todo.done)
    .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0));
  const orderedTodos = [...pendingTodos, ...completedTodos];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f8f7f4] px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-[#dbe9ff]/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-8 h-72 w-72 rounded-full bg-[#fde9d2]/70 blur-3xl" />

      <section className="relative mx-auto w-full max-w-xl rounded-2xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_80px_rgba(15,23,42,0.10)] backdrop-blur sm:p-7">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Daily Flow
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">
              My Vibe Todo
            </h1>
          </div>
          <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600">
            {pendingTodos.length} 未完成
          </span>
        </div>

        <form className="mt-6 flex gap-2" onSubmit={handleAddTodo}>
          <input
            type="text"
            placeholder="输入待办事项..."
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-4 text-sm text-zinc-900 outline-none ring-zinc-300 placeholder:text-zinc-400 focus:ring-2"
          />
          <button
            type="submit"
            className="h-11 shrink-0 rounded-lg bg-zinc-900 px-5 text-sm font-medium text-white transition hover:bg-zinc-700"
          >
            添加
          </button>
        </form>

        <ul className="mt-6 space-y-2">
          {orderedTodos.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition ${
                todo.done
                  ? "border-zinc-200 bg-zinc-50/80 text-zinc-400"
                  : "border-zinc-200 bg-white text-zinc-800 shadow-[0_2px_14px_rgba(15,23,42,0.05)]"
              }`}
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => handleToggleTodo(todo.id)}
                className="h-4 w-4 accent-zinc-900"
                aria-label={`切换待办状态: ${todo.text}`}
              />
              <span
                className={`flex-1 ${todo.done ? "line-through" : ""}`}
              >
                {todo.text}
              </span>
              <button
                type="button"
                onClick={() => handleDeleteTodo(todo.id)}
                className="rounded-md px-2 py-1 text-xs font-medium text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-700"
                aria-label={`删除待办: ${todo.text}`}
              >
                删除
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
