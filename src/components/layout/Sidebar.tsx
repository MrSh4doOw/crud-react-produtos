export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-slate-900 p-6 text-white">
      <h1 className="text-xl font-bold">Admin</h1>
      <nav className="mt-8 space-y-2">
        <button className="w-full rounded-lg bg-slate-700 px-4 text-left py-2 hover:bg-slate-800">
          Resumo
        </button>
        <button className="w-full rounded-lg bg-slate-700 px-4 text-left py-2 hover:bg-slate-800">
          Produtos
        </button>
      </nav>
    </aside>
  );
}
