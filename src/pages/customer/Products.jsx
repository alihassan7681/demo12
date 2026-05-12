import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, LayoutGrid } from "lucide-react";
import api from "../../api/axios.js";
import ProductGrid from "../../components/product/ProductGrid.jsx";
import ProductFilter from "../../components/product/ProductFilter.jsx";
import Pagination from "../../components/ui/Pagination.jsx";

function paramsFromSearch(searchParams) {
  return {
    category: searchParams.get("category") || "",
    brand: searchParams.get("brand") || "",
    size: searchParams.get("size") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    sort: searchParams.get("sort") || "newest",
    search: searchParams.get("search") || "",
    page: searchParams.get("page") || "1",
  };
}

function toUrlParams(f) {
  const p = new URLSearchParams();
  if (f.category) p.set("category", f.category);
  if (f.brand) p.set("brand", f.brand);
  if (f.size) p.set("size", f.size);
  if (f.minPrice) p.set("minPrice", f.minPrice);
  if (f.maxPrice) p.set("maxPrice", f.maxPrice);
  if (f.sort && f.sort !== "newest") p.set("sort", f.sort);
  if (f.search) p.set("search", f.search);
  if (f.page && f.page !== "1") p.set("page", f.page);
  return p;
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const applied = useMemo(() => paramsFromSearch(searchParams), [searchParams]);

  const [categories, setCategories] = useState([]);
  const [draft, setDraft] = useState(applied);
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(applied.search);

  useEffect(() => {
    setDraft(applied);
    setSearchInput(applied.search);
  }, [applied]);

  useEffect(() => {
    api.get("/categories").then((r) => setCategories(r.data.data || [])).catch(() => setCategories([]));
  }, []);

  // Mock category-specific products for demonstration
  const getCategoryProducts = useCallback((categoryId) => {
    const categoryProducts = {
      "formal-shoes": [
        { _id: "f1", name: "Classic Oxford Black", price: 8999, discountPrice: 7499, images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"], ratings: 4.8, numReviews: 124 },
        { _id: "f2", name: "Business Loafer Brown", price: 6999, images: ["https://images.unsplash.com/photo-1596404643764-2a2bivykd28?auto=format&fit=crop&w=600&q=80"], ratings: 4.6, numReviews: 89 },
        { _id: "f3", name: "Executive Dress Shoe", price: 10999, discountPrice: 8999, images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"], ratings: 4.9, numReviews: 156 }
      ],
      "casual-sneakers": [
        { _id: "c1", name: "Urban Street Sneaker", price: 4999, images: ["https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=80"], ratings: 4.5, numReviews: 203 },
        { _id: "c2", name: "Comfort Walking Shoe", price: 3999, discountPrice: 3499, images: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=600&q=80"], ratings: 4.7, numReviews: 178 },
        { _id: "c3", name: "Fashion Casual Sneaker", price: 5499, images: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80"], ratings: 4.4, numReviews: 92 }
      ],
      "sports-shoes": [
        { _id: "s1", name: "Professional Running Shoe", price: 7999, images: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80"], ratings: 4.8, numReviews: 267 },
        { _id: "s2", name: "Training Athletic Shoe", price: 6499, images: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=600&q=80"], ratings: 4.6, numReviews: 145 },
        { _id: "s3", name: "Gym Performance Shoe", price: 8999, discountPrice: 7499, images: ["https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=80"], ratings: 4.9, numReviews: 189 }
      ],
      "boots": [
        { _id: "b1", name: "Leather Ankle Boot", price: 9999, images: ["https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80"], ratings: 4.7, numReviews: 98 },
        { _id: "b2", name: "Winter Waterproof Boot", price: 11999, images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"], ratings: 4.8, numReviews: 134 },
        { _id: "b3", name: "Hiking Adventure Boot", price: 13999, discountPrice: 11999, images: ["https://images.unsplash.com/photo-1596404643764-2a2bivykd28?auto=format&fit=crop&w=600&q=80"], ratings: 4.6, numReviews: 76 }
      ],
      "running-shoes": [
        { _id: "r1", name: "Marathon Runner Pro", price: 8999, images: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80"], ratings: 4.9, numReviews: 223 },
        { _id: "r2", name: "Lightweight Racing Shoe", price: 7499, images: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=600&q=80"], ratings: 4.7, numReviews: 167 },
        { _id: "r3", name: "Trail Running Shoe", price: 9999, images: ["https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80"], ratings: 4.8, numReviews: 145 }
      ],
      "loafers": [
        { _id: "l1", name: "Classic Leather Loafer", price: 5999, images: ["https://images.unsplash.com/photo-1596404643764-2a2bivykd28?auto=format&fit=crop&w=600&q=80"], ratings: 4.5, numReviews: 89 },
        { _id: "l2", name: "Comfort Slip-On Shoe", price: 4499, images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"], ratings: 4.6, numReviews: 124 },
        { _id: "l3", name: "Modern Penny Loafer", price: 6999, images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"], ratings: 4.7, numReviews: 67 }
      ],
      "sandals": [
        { _id: "sa1", name: "Beach Summer Sandal", price: 2999, images: ["https://images.unsplash.com/photo-1608231387042-66d177307014?auto=format&fit=crop&w=600&q=80"], ratings: 4.3, numReviews: 145 },
        { _id: "sa2", name: "Leather Strap Sandal", price: 3999, images: ["https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=80"], ratings: 4.5, numReviews: 89 },
        { _id: "sa3", name: "Comfort Walking Sandal", price: 3499, images: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=600&q=80"], ratings: 4.4, numReviews: 112 }
      ],
      "dress-shoes": [
        { _id: "d1", name: "Formal Oxford Shoe", price: 7999, images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"], ratings: 4.8, numReviews: 198 },
        { _id: "d2", name: "Classic Derby Shoe", price: 6999, images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"], ratings: 4.6, numReviews: 134 },
        { _id: "d3", name: "Elegant Dress Pump", price: 8999, discountPrice: 7499, images: ["https://images.unsplash.com/photo-1596404643764-2a2bivykd28?auto=format&fit=crop&w=600&q=80"], ratings: 4.7, numReviews: 87 }
      ]
    };
    
    return categoryProducts[categoryId] || [];
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      // If category is selected and it's one of our mock categories, use mock data
      if (applied.category && getCategoryProducts(applied.category).length > 0) {
        const mockProducts = getCategoryProducts(applied.category);
        setProducts(mockProducts);
        setPagination({
          page: 1,
          pages: 1,
        });
      } else {
        // Otherwise fetch from API
        const params = new URLSearchParams();
        if (applied.category) params.set("category", applied.category);
        if (applied.brand) params.set("brand", applied.brand);
        if (applied.size) params.set("size", applied.size);
        if (applied.minPrice) params.set("minPrice", applied.minPrice);
        if (applied.maxPrice) params.set("maxPrice", applied.maxPrice);
        if (applied.sort) params.set("sort", applied.sort);
        if (applied.search) params.set("search", applied.search);
        params.set("page", applied.page || "1");
        params.set("limit", "12");
        const { data } = await api.get(`/products?${params.toString()}`);
        setProducts(data.data || []);
        setPagination({
          page: data.pagination?.page || 1,
          pages: data.pagination?.pages || 1,
        });
      }
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [applied, getCategoryProducts]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleFilterChange = (patch) => {
    setDraft((d) => ({ ...d, ...patch }));
  };

  const handleApply = () => {
    setSearchParams(toUrlParams({ ...draft, page: "1" }));
  };

  const handleReset = () => {
    setDraft({
      category: "",
      brand: "",
      size: "",
      minPrice: "",
      maxPrice: "",
      sort: "newest",
      search: "",
      page: "1",
    });
    setSearchInput("");
    setSearchParams({});
  };

  const onSearchSubmit = (e) => {
    e.preventDefault();
    const next = { ...applied, search: searchInput, page: "1" };
    setSearchParams(toUrlParams(next));
  };

  return (
    <div className="mx-auto max-w-[980px] space-y-4">
      <div className="flex items-center justify-between rounded-xl bg-[#efe0c7] px-4 py-3 text-sm">
        <p className="text-[#2C1A0E]/80">Showing {products.length} Products</p>
        <div className="flex items-center gap-2">
          <select
            className="rounded-lg border border-[#ccb79d] bg-[#F3E4C9] px-3 py-1 text-xs outline-none"
            value={draft.sort}
            onChange={(e) => handleFilterChange({ sort: e.target.value })}
          >
            <option value="newest">Sort by: Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top rated</option>
          </select>
          <button type="button" className="rounded-lg border border-[#ccb79d] bg-[#F3E4C9] p-2">
            <LayoutGrid className="h-4 w-4 text-[#2C1A0E]/70" />
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[240px_1fr]">
        <div>
          <ProductFilter
            categories={categories}
            values={draft}
            onChange={handleFilterChange}
            onApply={handleApply}
            onReset={handleReset}
          />
        </div>

        <div className="space-y-4">
          <form onSubmit={onSearchSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2C1A0E]/50" />
              <input
                type="search"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full rounded-xl border border-[#ccb79d] bg-[#F3E4C9] py-2.5 pl-10 pr-4 text-sm outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#A98B76] px-4 text-sm font-semibold text-white hover:bg-[#8f6f5c]"
            >
              Search
            </button>
          </form>

          <ProductGrid products={products} loading={loading} skeletonCount={12} />
          <Pagination
            className="mt-6"
            page={pagination.page}
            pages={pagination.pages}
            onPageChange={(p) => {
              setSearchParams(toUrlParams({ ...applied, page: String(p) }));
            }}
          />
        </div>
      </div>
    </div>
  );
}
