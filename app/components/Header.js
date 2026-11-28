export const Header = () => {
  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900 ">👋 Бат</h1>
      <nav className="flex gap-6 text-slate-600">
        <a href="#">Нүүр</a>
        <a href="#">Сонирхол</a>
        <a href="#">Холбоо барих</a>
      </nav>
    </header>
  );
};
