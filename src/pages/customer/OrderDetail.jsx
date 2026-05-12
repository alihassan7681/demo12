import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import api from "../../api/axios.js";
import { formatPrice } from "../../utils/formatPrice.js";
import { formatDateTime } from "../../utils/formatDate.js";
import Badge from "../../components/ui/Badge.jsx";
import Spinner from "../../components/ui/Spinner.jsx";

const STEPS = ["Pending", "Processing", "Shipped", "Delivered"];

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then((r) => setOrder(r.data.data || null))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="py-12 text-center">
        <p className="text-neutral-600">Order not found.</p>
        <Link to="/orders" className="mt-4 inline-block text-orange-500 hover:underline">
          Back to orders
        </Link>
      </div>
    );
  }

  const status = order.orderStatus;
  const cancelled = status === "Cancelled";
  const stepIndex = STEPS.indexOf(status);
  const allDelivered = status === "Delivered";

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/orders" className="text-sm font-medium text-orange-500 hover:underline">
            ← All orders
          </Link>
          <h1 className="mt-2 text-2xl font-black text-neutral-900">
            Order #{String(order._id).slice(-8).toUpperCase()}
          </h1>
          <p className="text-sm text-neutral-500">{formatDateTime(order.createdAt)}</p>
        </div>
        <Badge status={status}>{status}</Badge>
      </div>

      {!cancelled && (
        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="text-sm font-bold text-neutral-900">Status</h2>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            {STEPS.map((step, i) => {
              const completed = allDelivered || i < stepIndex;
              const current = !allDelivered && i === stepIndex;
              return (
                <div key={step} className="flex flex-1 items-center gap-3 sm:flex-col sm:items-center sm:text-center">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      completed
                        ? "bg-orange-500 text-white"
                        : current
                          ? "bg-white text-orange-500 ring-2 ring-orange-500"
                          : "bg-neutral-100 text-neutral-400"
                    }`}
                  >
                    {completed ? <Check className="h-5 w-5" /> : i + 1}
                  </span>
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        completed || current ? "text-neutral-900" : "text-neutral-400"
                      }`}
                    >
                      {step}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="text-lg font-bold text-neutral-900">Items</h2>
          <ul className="mt-4 divide-y divide-neutral-100">
            {(order.orderItems || []).map((item, idx) => (
              <li key={idx} className="flex gap-4 py-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                  {item.image ? <img src={item.image} alt="" className="h-full w-full object-cover" /> : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-neutral-900">{item.name}</p>
                  <p className="text-sm text-neutral-500">
                    Size {item.size} × {item.qty}
                  </p>
                </div>
                <p className="font-semibold text-neutral-900">{formatPrice(item.price * item.qty)}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-bold text-neutral-900">Shipping address</h2>
            <p className="mt-3 whitespace-pre-line text-sm text-neutral-600">
              {order.shippingAddress?.street || "—"}
              <br />
              {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zip}
              <br />
              {order.shippingAddress?.country}
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-bold text-neutral-900">Payment</h2>
            <p className="mt-3 text-sm text-neutral-600">
              Method: <span className="font-semibold text-neutral-900">{order.paymentMethod}</span>
            </p>
            <p className="mt-1 text-sm text-neutral-600">
              Paid: {order.isPaid ? "Yes" : "No"} · Delivered: {order.isDelivered ? "Yes" : "No"}
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <h2 className="text-lg font-bold text-neutral-900">Totals</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between text-neutral-600">
                <dt>Items</dt>
                <dd className="font-medium text-neutral-900">{formatPrice(order.itemsPrice)}</dd>
              </div>
              <div className="flex justify-between text-neutral-600">
                <dt>Tax</dt>
                <dd className="font-medium text-neutral-900">{formatPrice(order.taxPrice)}</dd>
              </div>
              <div className="flex justify-between text-neutral-600">
                <dt>Shipping</dt>
                <dd className="font-medium text-neutral-900">{formatPrice(order.shippingPrice)}</dd>
              </div>
              <div className="flex justify-between border-t border-neutral-200 pt-2 text-base font-bold text-neutral-900">
                <dt>Total</dt>
                <dd>{formatPrice(order.totalPrice)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
