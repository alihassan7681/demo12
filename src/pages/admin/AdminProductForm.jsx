import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { Plus, Trash2 } from "lucide-react";
import api from "../../api/axios.js";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import Spinner from "../../components/ui/Spinner.jsx";

const DEFAULT_SIZES = ["4", "5", "6", "7", "8", "9", "10", "11"];

function distributeStock(total, sizes) {
  if (!sizes?.length) return DEFAULT_SIZES.map((size) => ({ size, stock: 0 }));
  const n = sizes.length;
  const base = Math.floor(total / n);
  const rem = total % n;
  return sizes.map((size, i) => ({ size, stock: base + (i < rem ? 1 : 0) }));
}

export default function AdminProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [category, setCategory] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [images, setImages] = useState([""]);
  const [sizeRows, setSizeRows] = useState(() => DEFAULT_SIZES.map((size) => ({ size, stock: 0 })));

  useEffect(() => {
    api.get("/categories").then((r) => setCategories(r.data.data || [])).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        const p = data.data?.product;
        if (!cancelled && p) {
          setName(p.name || "");
          setBrand(p.brand || "");
          setDescription(p.description || "");
          setPrice(String(p.price ?? ""));
          setDiscountPrice(p.discountPrice != null ? String(p.discountPrice) : "");
          setCategory(p.category?._id || p.category || "");
          setIsFeatured(!!p.isFeatured);
          setImages(p.images?.length ? p.images : [""]);
          const mergedSizes = [...new Set([...DEFAULT_SIZES, ...(p.sizes || [])])].sort(
            (a, b) => Number(a) - Number(b)
          );
          const keySizes = p.sizes?.length ? p.sizes : mergedSizes;
          const rows = distributeStock(Number(p.stock) || 0, keySizes);
          const rowMap = Object.fromEntries(rows.map((r) => [String(r.size), r.stock]));
          setSizeRows(mergedSizes.map((s) => ({ size: String(s), stock: rowMap[String(s)] ?? 0 })));
        }
      } catch {
        toast.error("Could not load product");
        navigate("/admin/products");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, isEdit, navigate]);

  const updateRow = (size, stock) => {
    setSizeRows((rows) => rows.map((r) => (r.size === size ? { ...r, stock: Number(stock) || 0 } : r)));
  };

  const addImageField = () => setImages((imgs) => [...imgs, ""]);
  const updateImage = (i, v) => setImages((imgs) => imgs.map((x, j) => (j === i ? v : x)));
  const removeImage = (i) => setImages((imgs) => imgs.filter((_, j) => j !== i));

  const submit = async (e) => {
    e.preventDefault();
    const imgs = images.map((s) => s.trim()).filter(Boolean);
    const activeSizes = sizeRows.filter((r) => r.stock > 0).map((r) => r.size);
    const totalStock = sizeRows.reduce((sum, r) => sum + (Number(r.stock) || 0), 0);
    if (!name.trim() || !brand.trim()) {
      toast.error("Name and brand are required");
      return;
    }
    if (!category) {
      toast.error("Select a category");
      return;
    }
    if (activeSizes.length === 0 || totalStock <= 0) {
      toast.error("Add stock for at least one size");
      return;
    }
    const payload = {
      name: name.trim(),
      brand: brand.trim(),
      description: description.trim(),
      price: Number(price),
      discountPrice: discountPrice === "" ? null : Number(discountPrice),
      category,
      stock: totalStock,
      sizes: activeSizes,
      images: imgs,
      isFeatured,
    };
    if (Number.isNaN(payload.price) || payload.price < 0) {
      toast.error("Invalid price");
      return;
    }
    setSaving(true);
    try {
      if (isEdit) {
        const { data } = await api.put(`/admin/products/${id}`, payload);
        if (!data.success) throw new Error(data.message);
        toast.success("Product updated");
      } else {
        const { data } = await api.post("/admin/products", payload);
        if (!data.success) throw new Error(data.message);
        toast.success("Product created");
      }
      navigate("/admin/products");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-black text-neutral-900">{isEdit ? "Edit product" : "Add product"}</h1>
        <p className="text-sm text-neutral-500">Image URLs only — no file upload</p>
      </div>
      <form onSubmit={submit} className="space-y-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} required />
        </div>
        <label className="block text-left">
          <span className="mb-1 block text-xs font-medium text-neutral-600">Description</span>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-orange-500"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Price"
            type="number"
            min={0}
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <Input
            label="Discount price (optional)"
            type="number"
            min={0}
            step="0.01"
            value={discountPrice}
            onChange={(e) => setDiscountPrice(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-neutral-600">Category</label>
          <select
            className="w-full rounded-lg border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select…</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <input
            id="feat"
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="h-4 w-4 accent-orange-500"
          />
          <label htmlFor="feat" className="text-sm font-medium text-neutral-800">
            Featured product
          </label>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold text-neutral-900">Sizes & stock</p>
          <div className="overflow-x-auto rounded-xl border border-neutral-200">
            <table className="min-w-full text-sm">
              <thead className="bg-neutral-50 text-left text-xs font-semibold uppercase text-neutral-500">
                <tr>
                  <th className="px-4 py-2">Size (US)</th>
                  <th className="px-4 py-2">Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {sizeRows.map((row) => (
                  <tr key={row.size}>
                    <td className="px-4 py-2 font-medium">{row.size}</td>
                    <td className="px-4 py-2">
                      <input
                        type="number"
                        min={0}
                        value={row.stock}
                        onChange={(e) => updateRow(row.size, e.target.value)}
                        className="w-24 rounded-lg border border-neutral-200 px-2 py-1.5 text-sm"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-1 text-xs text-neutral-500">Total inventory is the sum of all rows. Only sizes with stock &gt; 0 are sold.</p>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold text-neutral-900">Image URLs</p>
          <div className="space-y-2">
            {images.map((url, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={url}
                  onChange={(e) => updateImage(i, e.target.value)}
                  placeholder="https://..."
                  className="flex-1 rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-orange-500"
                />
                {images.length > 1 && (
                  <Button type="button" variant="ghost" className="!p-2 text-red-600" onClick={() => removeImage(i)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
          <Button type="button" variant="secondary" className="mt-2" onClick={addImageField}>
            <Plus className="h-4 w-4" /> Add URL
          </Button>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Update product" : "Create product"}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate("/admin/products")}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
