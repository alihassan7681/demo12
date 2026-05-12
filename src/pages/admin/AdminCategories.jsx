import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Pencil, Trash2 } from "lucide-react";
import api from "../../api/axios.js";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import Modal from "../../components/ui/Modal.jsx";
import Spinner from "../../components/ui/Spinner.jsx";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [editCat, setEditCat] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/categories");
      setCategories(data.data || []);
    } catch {
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createCategory = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }
    setSaving(true);
    try {
      await api.post("/admin/categories", { name: name.trim(), description: description.trim() });
      toast.success("Category created");
      setName("");
      setDescription("");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not create");
    } finally {
      setSaving(false);
    }
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    if (!editCat) return;
    setSaving(true);
    try {
      await api.put(`/admin/categories/${editCat._id}`, {
        name: editCat.name.trim(),
        description: (editCat.description || "").trim(),
      });
      toast.success("Category updated");
      setEditCat(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/categories/${deleteId}`);
      toast.success("Category deleted");
      setDeleteId(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-black text-neutral-900">Categories</h1>
        <p className="text-sm text-neutral-500">Organize your catalog</p>
      </div>

      <form
        onSubmit={createCategory}
        className="max-w-xl space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-lg font-bold text-neutral-900">Add category</h2>
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <label className="block text-left">
          <span className="mb-1 block text-xs font-medium text-neutral-600">Description</span>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-orange-500"
          />
        </label>
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : "Add category"}
        </Button>
      </form>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      ) : (
        <div className="space-y-3">
          {categories.map((c) => (
            <div
              key={c._id}
              className="flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-neutral-900">{c.name}</p>
                <p className="text-sm text-neutral-500">{c.slug}</p>
                {c.description && <p className="mt-1 text-sm text-neutral-600">{c.description}</p>}
              </div>
              <div className="flex gap-1">
                <Button type="button" variant="ghost" className="!p-2" onClick={() => setEditCat({ ...c })}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button type="button" variant="ghost" className="!p-2 text-red-600" onClick={() => setDeleteId(c._id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={!!editCat}
        title="Edit category"
        onClose={() => setEditCat(null)}
        footer={
          <>
            <Button type="button" variant="secondary" onClick={() => setEditCat(null)}>
              Cancel
            </Button>
            <Button type="submit" form="edit-cat-form" disabled={saving}>
              {saving ? "Saving…" : "Save"}
            </Button>
          </>
        }
      >
        {editCat && (
          <form id="edit-cat-form" onSubmit={saveEdit} className="space-y-4">
            <Input
              label="Name"
              value={editCat.name}
              onChange={(e) => setEditCat((x) => ({ ...x, name: e.target.value }))}
              required
            />
            <label className="block text-left">
              <span className="mb-1 block text-xs font-medium text-neutral-600">Description</span>
              <textarea
                rows={3}
                value={editCat.description || ""}
                onChange={(e) => setEditCat((x) => ({ ...x, description: e.target.value }))}
                className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-orange-500"
              />
            </label>
          </form>
        )}
      </Modal>

      <Modal
        open={!!deleteId}
        title="Delete category?"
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
        <p className="text-sm text-neutral-600">Categories with products cannot be deleted.</p>
      </Modal>
    </div>
  );
}
