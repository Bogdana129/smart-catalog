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

const fieldLabelClass = "text-xs font-medium text-muted";
const fieldControlClass =
  "min-h-11 w-full min-w-0 rounded-md border border-border bg-surface px-3 text-sm text-ink placeholder:text-muted/80 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/25";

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
    <div className="w-full min-w-0">
      <div className="mb-6 rounded-lg border border-border bg-surface p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end">
          <label className="flex min-w-0 flex-1 basis-full flex-col gap-1.5 lg:min-w-[12rem] lg:basis-[min(100%,28rem)]">
            <span className={fieldLabelClass}>Пошук</span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Введіть назву товару"
              className={fieldControlClass}
            />
          </label>
          <label className="flex w-full min-w-0 flex-col gap-1.5 lg:w-44 lg:shrink-0 xl:w-48">
            <span className={fieldLabelClass}>Категорія</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={fieldControlClass}
            >
              <option value={ALL_CATEGORIES}>{ALL_CATEGORIES}</option>
              {productCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>
          <label className="flex w-full min-w-0 flex-col gap-1.5 lg:w-52 lg:shrink-0 xl:w-56">
            <span className={fieldLabelClass}>Сортування</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className={fieldControlClass}
            >
              <option value={SORT_DEFAULT}>{SORT_DEFAULT}</option>
              <option value={SORT_PRICE_ASC}>{SORT_PRICE_ASC}</option>
              <option value={SORT_PRICE_DESC}>{SORT_PRICE_DESC}</option>
            </select>
          </label>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-11 w-full shrink-0 rounded-md border border-border bg-canvas px-4 text-sm font-medium text-muted transition-colors hover:border-border hover:bg-surface hover:text-ink lg:w-auto"
          >
            Скинути фільтри
          </button>
        </div>
      </div>

      <p className="mb-4 text-sm text-muted">
        Знайдено товарів:{" "}
        <span className="font-semibold text-ink">{filteredProducts.length}</span>
      </p>

      {filteredProducts.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border bg-surface py-16 text-center text-sm text-muted">
          Товарів не знайдено
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <li key={product.id} className="min-w-0">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}