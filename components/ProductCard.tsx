import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

function formatPrice(price: number): string {
  return new Intl.NumberFormat("uk-UA").format(price) + " ₴";
}

export default function ProductCard({ product }: ProductCardProps) {
  const onSale =
    product.oldPrice !== undefined && product.oldPrice > product.price;

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="text-lg font-medium text-zinc-900">{product.name}</h2>
        {onSale ? (
          <span className="shrink-0 rounded-md bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-800">
            Акція
          </span>
        ) : null}
      </div>
      <p className="text-sm text-zinc-500">{product.category}</p>
      <div className="flex flex-wrap items-baseline gap-2">
        <p className="text-xl font-semibold text-zinc-900">
          {formatPrice(product.price)}
        </p>
        {onSale ? (
          <p className="text-base text-zinc-400 line-through">
            {formatPrice(product.oldPrice!)}
          </p>
        ) : null}
      </div>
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