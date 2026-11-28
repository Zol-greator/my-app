"use client";
import { useState } from "react";

export const SecretMessage = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col items-center justify-between min-h-[240px]">
      <h2 className="text-sm font-semibold text-slate-600 flex items-center gap-1.5">
        <span>🔒</span> Нууц мессеж
      </h2>

      <p className="text-5xl my-4">{isVisible ? "🔓" : "🔒"}</p>

      <button
        onClick={() => setIsVisible(!isVisible)}
        className="px-6 py-2 rounded-xl bg-[#9333EA] hover:bg-purple-700 text-white font-semibold text-sm transition-colors cursor-pointer"
      >
        {isVisible ? "Нуух" : "Харах"}
      </button>

      {isVisible && (
        <div className="mt-4 w-full bg-[#F3E8FF] text-[#6B21A8] text-xs font-medium text-center py-3 px-4 rounded-xl">
          🎉 Чи useState-ийг ойлголоо!
        </div>
      )}
    </div>
  );
};
