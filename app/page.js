import { Counter } from "./components/Counter";
import { LightSwitch } from "./components/LightSwitch";
import { SecretMessage } from "./components/SecretMessage";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F1F3F9] flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">useState</h1>
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <Counter />
        <LightSwitch />
        <SecretMessage />
      </div>
    </main>
  );
}
