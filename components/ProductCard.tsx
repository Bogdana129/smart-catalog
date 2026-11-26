import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

function formatPrice(price: number): string {
  return new Intl.NumberFormat("uk-UA").format(price) + " ₴";
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-medium text-zinc-900">{product.name}</h2>
      <p className="text-sm text-zinc-500">{product.category}</p>
      <p className="text-xl font-semibold text-zinc-900">
        {formatPrice(product.price)}
      </p>
      <p
        className={
          product.inStock
            ? "text-sm font-medium text-emerald-700"
            : "text-sm font-medium text-zinc-400"
        }
      >
        {product.inStock ? "В наявності" : "Немає в наявності"}
      </p>
    </article>
  );
}