import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios.js";
import { formatPrice } from "../../utils/formatPrice.js";
import { formatDate } from "../../utils/formatDate.js";
import Badge from "../../components/ui/Badge.jsx";
import Spinner from "../../components/ui/Spinner.jsx";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/orders/my-orders")
      .then((r) => setOrders(r.data.data || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-playfair text-5xl font-semibold tracking-tight">MY ORDERS</h1>
      <p className="mt-2 text-sm opacity-70">All orders</p>
      <div className="mt-8 space-y-4">
        {orders.length === 0 && <p className="text-sm opacity-70">No orders yet.</p>}
        {orders.map((o) => (
          <Link
            key={o._id}
            to={`/orders/${o._id}`}
            className="block rounded-2xl border border-[#ccb79d] bg-[#efe0c7] p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono opacity-70">Order #{String(o._id).slice(-5).toUpperCase()}</p>
                <p className="mt-1 text-xs opacity-70">Ordered on: {formatDate(o.createdAt)}</p>
              </div>
              <Badge status={o.orderStatus}>{o.orderStatus}</Badge>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm opacity-70">Qty: {o.orderItems?.length || 0}</span>
              <span className="text-lg font-bold">{formatPrice(o.totalPrice)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
