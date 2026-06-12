import type { Product } from "../types/Product";

type ProductCardProps = {
  product: Product;
  onToggleActive: (id: number) => void;
  onDelete: (id: number) => void;
};

export function ProductCard({
  product,
  onToggleActive,
  onDelete,
}: ProductCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{product.category}</p>
          <h4 className="text-lg font-bold">{product.name}</h4>
        </div>

        <span
          className={
            product.active
              ? "rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700"
              : "rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-600"
          }
        >
          {product.active ? "Ativo" : "Inativo"}
        </span>
      </div>

      <p className="mt-4 text-xl font-bold">
        {product.price.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </p>
      <p className="text-sm text-slate-500">
        Estoque: {product.stock} unidades
      </p>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => onToggleActive(product.id)}
          className="rounded-lg border px-3 py-2 text-sm"
        >
          {product.active ? "Inativar" : "Ativar"}
        </button>

        <button
          type="button"
          onClick={() => onDelete(product.id)}
          className="rounded-lg border px-3 py-2 text-sm text-red-700"
        >
          Excluir
        </button>
      </div>
    </article>
  );
}
