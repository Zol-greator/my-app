export const Content = () => {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <h3 className="text-lg font-bold text-slate-800">Миний сонирхол</h3>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3 bg-white">
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
            <p className="text-3xl">🎮</p>
            <p className="mt-3 font-medium text-slate-800">Тоглоом</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
            <p className="text-3xl">⚽</p>
            <p className="mt-3 font-medium text-slate-800">Хөлбөмбөг</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
            <p className="text-3xl">💻</p>
            <p className="mt-3 font-medium text-slate-800">Код бичих</p>
          </div>
        </div>
      </div>
    </section>
  );
};
