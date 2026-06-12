import "./App.css";
import { DashboardLayout } from "./components/layout/DashboardLayout";
function App() {
  return (
    <DashboardLayout>
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h3 className="text-xl font-bold">Conteúdo central</h3>
        <p className="mt-2 text-slate-600">Aqui entrará a página</p>
      </section>
    </DashboardLayout>
  );
}

export default App;
