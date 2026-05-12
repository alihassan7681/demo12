import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { formatPrice } from "../../utils/formatPrice.js";
import Button from "../../components/ui/Button.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import Modal from "../../components/ui/Modal.jsx";
import Spinner from "../../components/ui/Spinner.jsx";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [search, setSearch] = useState("");
  const [draftSearch, setDraftSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(pagination.page), limit: "10" });
      if (search) params.set("search", search);
      const { data } = await api.get(`/admin/products?${params}`);
      setProducts(data.data || []);
      setPagination({
        page: data.pagination?.page || 1,
        pages: data.pagination?.pages || 1,
      });
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [pagination.page, search]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/products/${deleteId}`);
      toast.success("Product deleted");
      setDeleteId(null);
      fetchList();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black text-neutral-900">Products</h1>
          <p className="text-sm text-neutral-500">Manage catalog</p>
        </div>
        <Link to="/admin/products/add">
          <Button type="button">
            <Plus className="h-4 w-4" /> Add product
          </Button>
        </Link>
      </div>

      <form
        className="flex max-w-md gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          setPagination((p) => ({ ...p, page: 1 }));
          setSearch(draftSearch);
        }}
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            value={draftSearch}
            onChange={(e) => setDraftSearch(e.target.value)}
            placeholder="Search name or brand..."
            className="w-full rounded-xl border border-neutral-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-orange-500"
          />
        </div>
        <Button type="submit">Search</Button>
      </form>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-neutral-100 bg-neutral-50 text-xs font-semibold uppercase text-neutral-500">
              <tr>
                <th className="px-4 py-3">Image</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Brand</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {products.map((p) => (
                <tr key={p._id}>
                  <td className="px-4 py-2">
                    <div className="h-12 w-12 overflow-hidden rounded-lg bg-neutral-100">
                      {p.images?.[0] ? <img src={p.images[0]} alt="" className="h-full w-full object-cover" /> : null}
                    </div>
                  </td>
                  <td className="px-4 py-2 font-medium text-neutral-900">{p.name}</td>
                  <td className="px-4 py-2 text-neutral-600">{p.brand}</td>
                  <td className="px-4 py-2">{formatPrice(p.discountPrice ?? p.price)}</td>
                  <td className="px-4 py-2">{p.stock}</td>
                  <td className="px-4 py-2 text-neutral-600">{p.category?.name || "—"}</td>
                  <td className="px-4 py-2">
                    <div className="flex gap-1">
                      <Link to={`/admin/products/edit/${p._id}`}>
                        <Button type="button" variant="ghost" className="!p-2">
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button type="button" variant="ghost" className="!p-2 text-red-600" onClick={() => setDeleteId(p._id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination
        page={pagination.page}
        pages={pagination.pages}
        onPageChange={(p) => setPagination((x) => ({ ...x, page: p }))}
      />

      <Modal
        open={!!deleteId}
        title="Delete product?"
        onClose={() => setDeleteId(null)}
        footer={
          <>
            <Button type="button" variant="secondary" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button type="button" variant="danger" disabled={deleting} onClick={confirmDelete}>
              {deleting ? "Deleting…" : "Delete"}
            </Button>
          </>
        }
      >
        <p className="text-sm text-neutral-600">This cannot be undone. Reviews for this product will be removed.</p>
      </Modal>
    </div>
  );
}
