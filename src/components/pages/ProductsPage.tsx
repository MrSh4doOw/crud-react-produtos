import { useState } from "react";
import { ProductCard } from "../products/ProductCard";
import { InitialProducts } from "../data/InitialProducts";
import type { Product, ProductFormData } from "../types/Product";
import { ProductForm } from "../products/ProductForm";

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(InitialProducts);
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);


  const normalizedSearch = search.toLowerCase().trim();

  function handleCreate(data: ProductFormData) {
    const newProduct: Product = {
      id: Date.now(),
      name: data.name,
      category: data.category,
      price: data.price,
      stock: data.stock,
      active: true,
    };

    setProducts((currentProducts) => [newProduct, ...currentProducts]);
  }

  function handleToggleActive(id: number) {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id == id ? { ...product, active: !product.active } : product,
      ),
    );
  }

  function handleDelete(id: number) {
    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id),
    );
  }

  function handleStartEdit(product: Product){
    setEditingProduct(product)
  }

  function handleCancelEdit(){
    setEditingProduct(null)
  }

  function handleSave(data: ProductFormData){
    if(!editingProduct){
        handleCreate(data)
        return
    }
  }
  const filteredProducts = products.filter((product) => {
    const name = product.name.toLowerCase();
    const category = product.category.toLowerCase();

    return (
      name.includes(normalizedSearch) || category.includes(normalizedSearch)
    );
  });

  return (
    <section className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold">Produtos</h3>
        <p className="text-slate-600">Gerencie os produtos cadastrados.</p>
      </div>

      <ProductForm onSubmit={handleCreate} />

      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="w-full rounded-lg border border-slate-300 px-4 py-2"
        placeholder="Buscar por nome ou categoria..."
      />

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onToggleActive={handleToggleActive}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </section>
  );
}
