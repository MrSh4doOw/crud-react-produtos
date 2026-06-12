import type { Product } from "../types/Product";

export const InitialProducts: Product[] = [
  {
    id: 1,
    name: "Mouse sem fio",
    category: "Periféricos",
    price: 89.9,
    stock: 18,
    active: true,
  },

  {
    id: 2,
    name: "Teclado mecânico",
    category: "Periféricos",
    price: 249.9,
    stock: 12,
    active: true,
  },

  {
    id: 3,
    name: "Monitor 24 polegadas",
    category: "Monitores",
    price: 899.9,
    stock: 7,
    active: false,
  },
];
