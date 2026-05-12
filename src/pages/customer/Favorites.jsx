import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import api from "../../api/axios.js";
import { useFavorites } from "../../hooks/useFavorites.js";
import ProductGrid from "../../components/product/ProductGrid.jsx";
import Button from "../../components/ui/Button.jsx";
import Spinner from "../../components/ui/Spinner.jsx";

export default function Favorites() {
  const { ids, removeFavorite } = useFavorites();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!ids.length) {
        setProducts([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const results = await Promise.all(
          ids.map((id) =>
            api.get(`/products/${id}`).then((r) => (r.data?.success ? r.data.data?.product : null)).catch(() => null)
          )
        );
        if (!cancelled) {
          const list = results.filter(Boolean);
          setProducts(list);
          const missing = ids.filter((id) => !list.some((p) => String(p._id) === String(id)));
          if (missing.length) missing.forEach((id) => removeFavorite(id));
        }
      } catch {
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [ids, removeFavorite]);

  return (
    <div className="mx-auto max-w-[980px]">
      <h1 className="font-playfair text-5xl font-semibold tracking-tight">MY FAVOURITES 🤎</h1>
      <p className="mt-2 text-xs opacity-70">{ids.length} items saved</p>

      {!ids.length && !loading ? (
        <div className="py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#ccb79d] bg-[#efe0c7] text-[#A98B76]">
            <Heart className="h-7 w-7" strokeWidth={1.5} />
          </div>
          <h2 className="mt-6 font-playfair text-2xl">No favourites yet</h2>
          <p className="mt-2 text-sm opacity-70">Tap the heart on any product to save it here.</p>
          <Link to="/products" className="mt-8 inline-block">
            <Button type="button" className="!bg-[#A98B76] hover:!bg-[#8f6f5c]">
              Start Shopping
            </Button>
          </Link>
        </div>
      ) : loading ? (
        <div className="flex justify-center py-24">
          <Spinner />
        </div>
      ) : (
        <div className="mt-8 rounded-2xl bg-[#efe0c7] p-4">
          <ProductGrid products={products} loading={false} />
        </div>
      )}
    </div>
  );
}
