"use client";
import { useState } from "react";

export const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col items-center justify-between min-h-[240px]">
      <h2 className="text-sm font-semibold text-slate-600 flex items-center gap-1.5">
        <span>🔢</span> Тоолуур
      </h2>

      <p className="text-5xl font-bold text-slate-900 my-4">{count}</p>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setCount(count - 1)}
          disabled={count === 0}
          className="w-10 h-10 rounded-full bg-[#131722] text-white font-semibold flex items-center justify-center hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
        >
          −
        </button>
        <button
          onClick={() => setCount(count + 1)}
          className="w-10 h-10 rounded-full bg-[#131722] text-white font-semibold flex items-center justify-center hover:bg-slate-800 cursor-pointer"
        >
          +
        </button>
      </div>
    </div>
  );
};
