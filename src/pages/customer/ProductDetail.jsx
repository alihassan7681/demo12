import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, ShoppingBag, ChevronLeft } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { useAuth } from "../../hooks/useAuth.js";
import { useCart } from "../../hooks/useCart.js";
import { formatPrice } from "../../utils/formatPrice.js";
import { formatDate } from "../../utils/formatDate.js";
import Button from "../../components/ui/Button.jsx";
import Spinner from "../../components/ui/Spinner.jsx";
import FavoriteButton from "../../components/product/FavoriteButton.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const { isAuthenticated, token } = useAuth();
  const { addToCart } = useCart();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImg, setMainImg] = useState(0);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const { data: res } = await api.get(`/products/${id}`);
        if (!cancelled && res.success) {
          setData(res.data);
          const first = res.data?.product?.sizes?.[0] || "";
          setSize(first);
          setMainImg(0);
        }
      } catch {
        if (!cancelled) setData(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, token]);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  if (!data?.product) {
    return (
      <div className="py-16 text-center">
        <p className="text-neutral-600">Product not found.</p>
        <Link to="/products" className="mt-4 inline-block text-orange-500 hover:underline">
          Back to shop
        </Link>
      </div>
    );
  }

  const { product, reviews = [], canReview = false, hasReviewed = false } = data;
  const images = product.images?.length ? product.images : [""];
  const price = Number(product.price);
  const disc = product.discountPrice != null ? Number(product.discountPrice) : null;
  const effective = disc != null && !Number.isNaN(disc) ? disc : price;

  const handleAdd = () => {
    if (!size) {
      toast.error("Please select a size");
      return;
    }
    addToCart(product, size, qty);
    toast.success("Added to cart");
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error("Log in to leave a review");
      return;
    }
    setSubmitting(true);
    try {
      await api.post(`/products/${id}/reviews`, {
        rating: reviewRating,
        comment: reviewComment,
      });
      toast.success("Review submitted");
      setReviewComment("");
      const { data: res } = await api.get(`/products/${id}`);
      if (res.success) setData(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-10">
      <Link
        to="/products"
        className="inline-flex items-center gap-1 text-sm font-medium text-neutral-600 hover:text-orange-500"
      >
        <ChevronLeft className="h-4 w-4" /> Back to products
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
            {images[mainImg] ? (
              <img src={images[mainImg]} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-neutral-400">No image</div>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {images.map((src, i) =>
              src ? (
                <button
                  key={i}
                  type="button"
                  onClick={() => setMainImg(i)}
                  className={`h-16 w-16 overflow-hidden rounded-lg border-2 ${
                    mainImg === i ? "border-orange-500" : "border-transparent"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ) : null
            )}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-orange-500">{product.brand}</p>
          <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
            <h1 className="text-3xl font-black text-neutral-900">{product.name}</h1>
            <FavoriteButton productId={product._id} className="!h-11 !w-11 shrink-0" />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${i < Math.round(product.ratings || 0) ? "fill-current" : "text-neutral-200"}`}
                />
              ))}
            </div>
            <span className="text-sm text-neutral-600">
              {product.ratings?.toFixed?.(1) ?? 0} · {product.numReviews ?? 0} reviews
            </span>
          </div>
          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-black text-neutral-900">{formatPrice(effective)}</span>
            {disc != null && disc < price && (
              <span className="text-lg text-neutral-400 line-through">{formatPrice(price)}</span>
            )}
          </div>
          <p className="mt-2 text-sm text-neutral-500">In stock: {product.stock}</p>

          <div className="mt-8">
            <p className="text-sm font-semibold text-neutral-900">Size</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(product.sizes || []).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`min-w-[2.75rem] rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                    size === s
                      ? "border-orange-500 bg-orange-500 text-white"
                      : "border-neutral-200 bg-white text-neutral-800 hover:border-orange-300"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-xl border border-neutral-200">
              <button
                type="button"
                className="px-4 py-2 text-lg font-medium"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="min-w-[2rem] text-center font-semibold">{qty}</span>
              <button type="button" className="px-4 py-2 text-lg font-medium" onClick={() => setQty((q) => q + 1)}>
                +
              </button>
            </div>
            <Button type="button" className="!px-8" onClick={handleAdd}>
              <ShoppingBag className="h-5 w-5" /> Add to cart
            </Button>
          </div>

          <div className="mt-10 border-t border-neutral-100 pt-8">
            <h2 className="text-lg font-bold text-neutral-900">Description</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-neutral-600">{product.description}</p>
          </div>
        </div>
      </div>

      <section className="border-t border-neutral-100 pt-10">
        <h2 className="text-xl font-black text-neutral-900">Reviews</h2>
        <div className="mt-6 space-y-4">
          {reviews.length === 0 && <p className="text-sm text-neutral-500">No reviews yet.</p>}
          {reviews.map((r) => (
            <div key={r._id} className="rounded-2xl border border-neutral-200 bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-neutral-900">{r.user?.name || "Customer"}</span>
                <span className="text-xs text-neutral-400">{formatDate(r.createdAt)}</span>
              </div>
              <div className="mt-1 flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < r.rating ? "fill-current" : "text-neutral-200"}`} />
                ))}
              </div>
              {r.comment && <p className="mt-2 text-sm text-neutral-600">{r.comment}</p>}
            </div>
          ))}
        </div>

        {isAuthenticated && hasReviewed && (
          <p className="mt-8 max-w-lg rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-600">
            You have already submitted a review for this product.
          </p>
        )}

        {isAuthenticated && !hasReviewed && !canReview && (
          <p className="mt-8 max-w-lg rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Only customers who <strong>purchased this product</strong> (in a non-cancelled order) can leave a review.
          </p>
        )}

        {!isAuthenticated && (
          <p className="mt-8 max-w-lg rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-600">
            <Link to="/login" className="font-semibold text-orange-500 hover:underline">
              Log in
            </Link>{" "}
            to leave a review — only after you&apos;ve ordered this product.
          </p>
        )}

        {isAuthenticated && canReview && (
          <form onSubmit={submitReview} className="mt-8 max-w-lg space-y-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <h3 className="font-bold text-neutral-900">Write a review</h3>
            <p className="text-xs text-neutral-500">You ordered this product — share your experience.</p>
            <div>
              <label className="text-xs font-medium text-neutral-600">Rating</label>
              <select
                className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm"
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} stars
                  </option>
                ))}
              </select>
            </div>
            <label className="block text-left">
              <span className="mb-1 block text-xs font-medium text-neutral-600">Comment</span>
              <textarea
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />
            </label>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Submitting…" : "Submit review"}
            </Button>
          </form>
        )}
      </section>
    </div>
  );
}
