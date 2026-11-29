"use client";

import { useState } from "react";

export default function TodoPage() {
  const [todos, setTodos] = useState([
    { id: 1, text: "done job", completed: true },
    { id: 2, text: "todo job", completed: false },
  ]);

  const [inputText, setInputText] = useState("");
  const [filter, setFilter] = useState("all");

  const handleAdd = () => {
    if (inputText.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: inputText.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputText("");
  };

  const handleToggle = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );
    setTodos(updatedTodos);
  };

  const handleDelete = (id) => {
    const remainingTodos = todos.filter((todo) => todo.id !== id);
    setTodos(remainingTodos);
  };

  const handleClearCompleted = () => {
    const activeTodos = todos.filter((todo) => !todo.completed);
    setTodos(activeTodos);
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
        <div>
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <span>✅</span> Хийх ажил
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {completedCount} / {todos.length} дууссан
          </p>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Шинэ ажил бичих..."
            className="flex-1 px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-slate-400 text-gray-800 placeholder:text-gray-400"
          />
          <button
            onClick={handleAdd}
            disabled={inputText.trim() === ""}
            className="px-4 py-2 text-sm font-medium rounded-xl text-white bg-slate-900 disabled:bg-slate-300 disabled:cursor-not-allowed transition"
          >
            Нэмэх
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`py-2 text-sm font-medium rounded-xl transition ${
              filter === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-50 text-gray-600 hover:bg-slate-100"
            }`}
          >
            Бүгд
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`py-2 text-sm font-medium rounded-xl transition ${
              filter === "active"
                ? "bg-slate-900 text-white"
                : "bg-slate-50 text-gray-600 hover:bg-slate-100"
            }`}
          >
            Хийх
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`py-2 text-sm font-medium rounded-xl transition ${
              filter === "completed"
                ? "bg-slate-900 text-white"
                : "bg-slate-50 text-gray-600 hover:bg-slate-100"
            }`}
          >
            Дууссан
          </button>
        </div>

        <div className="space-y-2">
          {filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between p-3 bg-slate-50/70 border border-gray-100 rounded-xl"
            >
              <label className="flex items-center gap-3 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                  className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                />
                <span
                  className={`text-sm ${
                    todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {todo.text}
                </span>
              </label>

              <button
                onClick={() => handleDelete(todo.id)}
                className="text-gray-400 hover:text-red-500 transition p-1"
                title="Устгах"
              >
                🗑️
              </button>
            </div>
          ))}

          {filteredTodos.length === 0 && (
            <p className="text-center text-sm text-gray-400 py-4">
              Жагсаалт хоосон байна
            </p>
          )}
        </div>

        {completedCount > 0 && (
          <div className="text-center pt-1">
            <button
              onClick={handleClearCompleted}
              className="text-xs text-gray-400 hover:text-gray-600 transition"
            >
              Дууссанг арилгах ({completedCount})
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
