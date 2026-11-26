export type Product = {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Apple iPhone 15",
    price: 38999,
    oldPrice: 42999,
    category: "Смартфони",
    inStock: true,
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: 34999,
    category: "Смартфони",
    inStock: false,
  },
  {
    id: 3,
    name: "Apple MacBook Air 13\" M3",
    price: 52999,
    category: "Ноутбуки",
    inStock: true,
  },
  {
    id: 4,
    name: "Lenovo ThinkPad E14",
    price: 28999,
    category: "Ноутбуки",
    inStock: true,
  },
  {
    id: 5,
    name: "Apple AirPods Pro (2-го покоління)",
    price: 10999,
    oldPrice: 12999,
    category: "Навушники",
    inStock: true,
  },
  {
    id: 6,
    name: "Sony WH-1000XM5",
    price: 14999,
    category: "Навушники",
    inStock: true,
  },
];

export const productCategories = ["Смартфони", "Ноутбуки", "Навушники"] as const;