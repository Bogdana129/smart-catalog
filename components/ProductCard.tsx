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
    <article className="flex h-full flex-col rounded-lg border border-border bg-surface p-4 sm:p-5">
      <div className="flex flex-1 flex-col gap-2">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">
          {product.category}
        </p>
        <h2 className="text-base leading-snug font-semibold text-ink sm:text-lg">
          {product.name}
        </h2>
        <p
          className={
            product.inStock
              ? "text-sm font-medium text-in-stock"
              : "text-sm font-medium text-muted"
          }
        >
          {product.inStock ? "В наявності" : "Немає в наявності"}
        </p>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {onSale ? (
            <span className="rounded bg-accent px-2 py-0.5 text-xs font-semibold text-white">
              Акція
            </span>
          ) : null}
        </div>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <p className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {formatPrice(product.price)}
          </p>
          {onSale ? (
            <p className="text-sm text-muted line-through">
              {formatPrice(product.oldPrice!)}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}