"use client";

import { useMemo, useState } from "react";
import {
  productCategories,
  products,
} from "@/data/products";
import ProductCard from "@/components/ProductCard";

const ALL_CATEGORIES = "Усі категорії";
const SORT_DEFAULT = "За замовчуванням";
const SORT_PRICE_ASC = "Від дешевих до дорогих";
const SORT_PRICE_DESC = "Від дорогих до дешевих";

export default function Catalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [sort, setSort] = useState(SORT_DEFAULT);

  function resetFilters() {
    setSearch("");
    setCategory(ALL_CATEGORIES);
    setSort(SORT_DEFAULT);
  }

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesSearch =
        query === "" ||
        product.name.toLowerCase().includes(query);
      const matchesCategory =
        category === ALL_CATEGORIES || product.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sort === SORT_DEFAULT) {
      return filtered;
    }

    const sorted = [...filtered];
    if (sort === SORT_PRICE_ASC) {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === SORT_PRICE_DESC) {
      sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  }, [search, category, sort]);

  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end">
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
        <label className="flex flex-col gap-1.5 sm:w-56">
          <span className="text-sm text-zinc-600">Сортування</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-zinc-900 outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-300"
          >
            <option value={SORT_DEFAULT}>{SORT_DEFAULT}</option>
            <option value={SORT_PRICE_ASC}>{SORT_PRICE_ASC}</option>
            <option value={SORT_PRICE_DESC}>{SORT_PRICE_DESC}</option>
          </select>
        </label>
        <button
          type="button"
          onClick={resetFilters}
          className="shrink-0 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
        >
          Скинути фільтри
        </button>
      </div>

      <p className="mb-4 text-sm text-zinc-600">
        Знайдено товарів: {filteredProducts.length}
      </p>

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