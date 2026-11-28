"use client";
import { useState } from "react";

export const LightSwitch = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <div
      className={`rounded-2xl shadow-sm p-6 flex flex-col items-center justify-between min-h-[240px] transition-colors ${
        isOn
          ? "bg-[#FEF9C3] border border-yellow-200 text-slate-800"
          : "bg-[#111625] border border-slate-800 text-white"
      }`}
    >
      <h2 className="text-sm font-semibold flex items-center gap-1.5">
        <span>💡</span> Гэрэл
      </h2>

      <p className="text-5xl my-4">{isOn ? "💡" : "🌑"}</p>

      <button
        onClick={() => setIsOn(!isOn)}
        className="px-6 py-2 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-slate-900 font-semibold text-sm transition-colors cursor-pointer"
      >
        {isOn ? "Унтраах" : "Асаах"}
      </button>
    </div>
  );
};
