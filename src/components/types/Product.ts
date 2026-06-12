export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  active: boolean;
};

export type ProductFormData = {
  name: string;
  category: string;
  price: number;
  stock: number;
};
