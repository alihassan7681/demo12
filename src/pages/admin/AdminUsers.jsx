import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Trash2, UserCog } from "lucide-react";
import api from "../../api/axios.js";
import { formatDate } from "../../utils/formatDate.js";
import Button from "../../components/ui/Button.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import Modal from "../../components/ui/Modal.jsx";
import Spinner from "../../components/ui/Spinner.jsx";
import { useAuth } from "../../hooks/useAuth.js";

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(pagination.page), limit: "12" });
      const { data } = await api.get(`/admin/users?${params}`);
      setUsers(data.data || []);
      setPagination({
        page: data.pagination?.page || 1,
        pages: data.pagination?.pages || 1,
      });
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, [pagination.page]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const toggleRole = async (u) => {
    const next = u.role === "admin" ? "user" : "admin";
    try {
      await api.put(`/admin/users/${u._id}/role`, { role: next });
      toast.success(`Role updated to ${next}`);
      fetchList();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update role");
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/users/${deleteId}`);
      toast.success("User deleted");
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
      <div>
        <h1 className="text-2xl font-black text-neutral-900">Users</h1>
        <p className="text-sm text-neutral-500">Roles and access</p>
      </div>
      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-neutral-100 bg-neutral-50 text-xs font-semibold uppercase text-neutral-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="px-4 py-3 font-medium text-neutral-900">{u.name}</td>
                  <td className="px-4 py-3 text-neutral-600">{u.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        u.role === "admin" ? "bg-orange-100 text-orange-800" : "bg-neutral-100 text-neutral-700"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-neutral-600">{formatDate(u.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        className="!p-2"
                        title="Toggle role"
                        onClick={() => toggleRole(u)}
                      >
                        <UserCog className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        className="!p-2 text-red-600"
                        disabled={String(u._id) === String(currentUser?._id)}
                        onClick={() => setDeleteId(u._id)}
                      >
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
        title="Delete user?"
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
        <p className="text-sm text-neutral-600">This permanently removes the user account.</p>
      </Modal>
    </div>
  );
}
