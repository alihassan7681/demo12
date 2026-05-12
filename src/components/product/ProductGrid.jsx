import ProductCard from "./ProductCard.jsx";

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#ccb79d] bg-[#efe0c7]">
      <div className="m-2 aspect-[4/3] animate-pulse rounded-xl bg-[#ead9bf]" />
      <div className="space-y-2 p-4">
        <div className="mx-auto h-4 w-3/4 animate-pulse rounded bg-[#ead9bf]" />
        <div className="mx-auto h-4 w-1/3 animate-pulse rounded bg-[#ead9bf]" />
        <div className="mx-auto h-8 w-full animate-pulse rounded bg-[#d9c7ae]" />
      </div>
    </div>
  );
}

export default function ProductGrid({ products, loading, skeletonCount = 8 }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }
  if (!products?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-[#ccb79d] bg-[#efe0c7] py-16 text-center text-[#2C1A0E]/70">
        No products match your filters.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}
