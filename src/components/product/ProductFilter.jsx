import { useMemo } from "react";
import Input from "../ui/Input.jsx";
import Button from "../ui/Button.jsx";

const SIZE_OPTIONS = ["3", "3.5", "4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13", "13.5", "14"];

const STATIC_CATEGORIES = [
  { _id: "formal-shoes", name: "Formal Shoes" },
  { _id: "casual-sneakers", name: "Casual Sneakers" },
  { _id: "sports-shoes", name: "Sports Shoes" },
  { _id: "boots", name: "Boots" },
  { _id: "loafers", name: "Loafers" },
  { _id: "sandals", name: "Sandals" },
  { _id: "running-shoes", name: "Running Shoes" },
  { _id: "dress-shoes", name: "Dress Shoes" },
  { _id: "hiking-boots", name: "Hiking Boots" },
  { _id: "walking-shoes", name: "Walking Shoes" },
  { _id: "athletic-shoes", name: "Athletic Shoes" },
  { _id: "comfort-shoes", name: "Comfort Shoes" },
  { _id: "work-boots", name: "Work Boots" },
  { _id: "canvas-shoes", name: "Canvas Shoes" },
  { _id: "leather-shoes", name: "Leather Shoes" }
];

export default function ProductFilter({
  categories = [],
  values,
  onChange,
  onApply,
  onReset,
  maxPriceDefault = 500,
}) {
  const { category, brand, size, minPrice, maxPrice, sort } = values;

  const allCategories = useMemo(() => {
    const apiCategories = categories.map(cat => ({
      _id: cat._id || cat.name?.toLowerCase().replace(/\s+/g, '-'),
      name: cat.name || cat
    }));
    
    const combined = [...apiCategories];
    
    STATIC_CATEGORIES.forEach(staticCat => {
      if (!combined.some(cat => cat._id === staticCat._id || cat.name.toLowerCase() === staticCat.name.toLowerCase())) {
        combined.push(staticCat);
      }
    });
    
    return combined.sort((a, b) => a.name.localeCompare(b.name));
  }, [categories]);

  const rangeMax = useMemo(() => maxPriceDefault, [maxPriceDefault]);

  return (
    <div className="space-y-6 rounded-2xl border border-[#ccb79d] bg-[#e7d5ba] p-4 lg:sticky lg:top-24">
      <div className="flex items-center justify-between">
        <h2 className="font-playfair text-2xl">FILTER</h2>
        <Button type="button" variant="ghost" className="!py-1 !text-xs hover:!bg-[#ead9bf]" onClick={onReset}>
          Reset
        </Button>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#2C1A0E]/80">Category</label>
        <select
          className="w-full rounded-lg border border-[#ccb79d] bg-[#F3E4C9] px-3 py-2 text-sm outline-none focus:border-[#A98B76]"
          value={category}
          onChange={(e) => onChange({ category: e.target.value })}
        >
          <option value="">All categories</option>
          {allCategories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <Input
        label="Brand"
        placeholder="Search brand"
        value={brand}
        onChange={(e) => onChange({ brand: e.target.value })}
      />

      <div>
        <label className="mb-1 block text-xs font-medium text-[#2C1A0E]/80">Size</label>
        <select
          className="w-full rounded-lg border border-[#ccb79d] bg-[#F3E4C9] px-3 py-2 text-sm outline-none focus:border-[#A98B76]"
          value={size}
          onChange={(e) => onChange({ size: e.target.value })}
        >
          <option value="">Select size</option>
          {SIZE_OPTIONS.map((s) => (
            <option key={s} value={s}>
              Size {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-[#2C1A0E]/80">Price Range</p>
        <div className="flex gap-2">
          <Input
            type="number"
            min={0}
            placeholder="Min"
            value={minPrice}
            onChange={(e) => onChange({ minPrice: e.target.value })}
            className="!mb-0 flex-1"
          />
          <Input
            type="number"
            min={0}
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => onChange({ maxPrice: e.target.value })}
            className="!mb-0 flex-1"
          />
        </div>
        <input
          type="range"
          min={0}
          max={rangeMax}
          value={maxPrice === "" ? rangeMax : Number(maxPrice) || rangeMax}
          onChange={(e) => onChange({ maxPrice: e.target.value })}
          className="mt-3 w-full accent-[#A98B76]"
        />
        <p className="mt-1 text-xs text-[#2C1A0E]/60">
          {formatPriceLabel(minPrice || 0)} — {formatPriceLabel(maxPrice || rangeMax)}
        </p>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#2C1A0E]/80">Sort by</label>
        <select
          className="w-full rounded-lg border border-[#ccb79d] bg-[#F3E4C9] px-3 py-2 text-sm outline-none focus:border-[#A98B76]"
          value={sort}
          onChange={(e) => onChange({ sort: e.target.value })}
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>

      <button
        type="button"
        className="w-full rounded-lg bg-[#A98B76] py-2 text-xs font-semibold text-white hover:bg-[#8f6f5c]"
        onClick={onApply}
      >
        Apply Filter
      </button>
    </div>
  );
}

function formatPriceLabel(n) {
  return new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(n);
}
