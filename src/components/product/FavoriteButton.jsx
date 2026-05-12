import { Heart } from "lucide-react";
import toast from "react-hot-toast";
import { useFavorites } from "../../hooks/useFavorites.js";

export default function FavoriteButton({ productId, className = "" }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(productId);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(productId);
    toast.success(active ? "Removed from favorites" : "Added to favorites", { duration: 2000 });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/90 shadow-sm backdrop-blur transition hover:bg-white hover:border-orange-300 ${className}`}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart
        className={`h-5 w-5 ${active ? "fill-orange-500 stroke-orange-500 text-orange-500" : "text-neutral-500"}`}
      />
    </button>
  );
}
