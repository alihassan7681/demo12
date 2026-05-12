import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { formatPrice } from "../../utils/formatPrice.js";
import FavoriteButton from "./FavoriteButton.jsx";

export default function ProductCard({ product }) {
  const img = product.images?.[0];
  const price = Number(product.price);
  const disc = product.discountPrice != null ? Number(product.discountPrice) : null;
  const effective = disc != null && !Number.isNaN(disc) ? disc : price;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#ccb79d] bg-[#efe0c7] shadow-sm transition hover:shadow-md">
      <FavoriteButton productId={product._id} className="absolute right-2 top-2 z-10" />
      <Link to={`/products/${product._id}`} className="flex flex-1 flex-col">
        <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#ead9bf] p-2">
          {img ? (
            <img
              src={img}
              alt=""
              className="h-full w-full rounded-lg object-cover transition duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#2C1A0E]/40">No image</div>
          )}
        </div>
        <div className="flex flex-1 flex-col px-4 pb-4 pt-3 text-center">
          <h3 className="font-playfair text-base text-[#2C1A0E]">{product.name}</h3>
          <p className="mt-1 text-sm font-semibold text-[#2C1A0E]">{formatPrice(effective)}</p>
          <div className="mt-2 flex items-center justify-center gap-1 text-[#A98B76]">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span className="text-xs font-medium text-[#2C1A0E]/70">
              {product.ratings?.toFixed?.(1) ?? product.ratings ?? 0} ({product.numReviews ?? 0})
            </span>
          </div>
          <button
            type="button"
            className="mt-3 rounded-lg bg-[#A98B76] py-2 text-xs font-semibold text-white hover:bg-[#8f6f5c]"
          >
            Add to Cart
          </button>
        </div>
      </Link>
    </div>
  );
}
