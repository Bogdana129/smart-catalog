"use client";

import { useMemo, useState } from "react";
import {
  productCategories,
  products,
} from "@/data/products";
import ProductCard from "@/components/ProductCard";

const ALL_CATEGORIES = "Усі категорії";

export default function Catalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSearch =
        query === "" ||
        product.name.toLowerCase().includes(query);
      const matchesCategory =
        category === ALL_CATEGORIES || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="flex flex-1 flex-col gap-1.5">
          <span className="text-sm text-zinc-600">Пошук</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Введіть назву товару"
            className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-300"
          />
        </label>
        <label className="flex flex-col gap-1.5 sm:w-56">
          <span className="text-sm text-zinc-600">Категорія</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-zinc-900 outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-300"
          >
            <option value={ALL_CATEGORIES}>{ALL_CATEGORIES}</option>
            {productCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filteredProducts.length === 0 ? (
        <p className="py-16 text-center text-zinc-500">Товарів не знайдено</p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}