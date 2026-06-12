import { useState } from "react";
import type { ProductFormData } from "../types/Product";

type ProductFormProps = {
  onSubmit: (data: ProductFormData) => void;
};

const initialForm: ProductFormData = {
  name: "",
  category: "",
  price: 0,
  stock: 0,
};

export function ProductForm({ onSubmit }: ProductFormProps) {
  const [form, setForm] = useState<ProductFormData>(initialForm);

  function updateField(field: keyof ProductFormData, value: string) {
    setForm((current) => ({
      ...current,
      [field]: field === "price" || field === "stock" ? Number(value) : value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(form);
    setForm(initialForm);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 shadow-sm"
    >
      <h4 className="text-lg font-bold">Cadastrar produto</h4>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <input
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2"
          placeholder="Nome"
        />

        <input
          value={form.category}
          onChange={(event) => updateField("category", event.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2"
          placeholder="Categoria"
        />

        <input
          type="number"
          value={form.price}
          onChange={(event) => updateField("price", event.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2"
          placeholder="Preço"
        />

        <input
          type="number"
          value={form.stock}
          onChange={(event) => updateField("stock", event.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-2"
          placeholder="Estoque"
        />
      </div>

      <button className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white">
        Salvar produto
      </button>
    </form>
  );
}
