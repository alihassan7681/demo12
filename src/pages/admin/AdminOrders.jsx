import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { formatPrice } from "../../utils/formatPrice.js";
import { formatDateTime } from "../../utils/formatDate.js";
import { formatOrderAddressLine, formatOrderAddressBlock } from "../../utils/formatAddress.js";
import Badge from "../../components/ui/Badge.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import Spinner from "../../components/ui/Spinner.jsx";

const STATUSES = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(pagination.page), limit: "12" });
      if (statusFilter) params.set("orderStatus", statusFilter);
      const { data } = await api.get(`/admin/orders?${params}`);
      setOrders(data.data || []);
      setPagination({
        page: data.pagination?.page || 1,
        pages: data.pagination?.pages || 1,
      });
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [pagination.page, statusFilter]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const updateStatus = async (orderId, orderStatus) => {
    setUpdating(orderId);
    try {
      await api.put(`/admin/orders/${orderId}/status`, { orderStatus });
      toast.success("Order updated");
      fetchList();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-neutral-900">Orders</h1>
        <p className="text-sm text-neutral-500">Filter and update fulfillment status</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm text-neutral-600">
          Status:{" "}
          <select
            className="ml-2 rounded-lg border border-neutral-200 px-3 py-2 text-sm"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPagination((p) => ({ ...p, page: 1 }));
            }}
          >
            <option value="">All</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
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
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Shipping address</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="px-4 py-3 font-mono text-xs">{String(o._id).slice(-8).toUpperCase()}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-neutral-900">{o.user?.name}</div>
                    <div className="text-xs text-neutral-500">{o.user?.email}</div>
                  </td>
                  <td className="max-w-[200px] px-4 py-3 align-top">
                    <p
                      className="line-clamp-3 text-xs text-neutral-700"
                      title={formatOrderAddressBlock(o.shippingAddress)}
                    >
                      {formatOrderAddressLine(o.shippingAddress)}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-neutral-600">{formatDateTime(o.createdAt)}</td>
                  <td className="px-4 py-3 font-semibold">{formatPrice(o.totalPrice)}</td>
                  <td className="px-4 py-3">
                    <Badge status={o.orderStatus}>{o.orderStatus}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      className="rounded-lg border border-neutral-200 px-2 py-1.5 text-sm"
                      value={o.orderStatus}
                      disabled={updating === o._id}
                      onChange={(e) => updateStatus(o._id, e.target.value)}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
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
    </div>
  );
}
