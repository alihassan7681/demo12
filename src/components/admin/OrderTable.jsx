import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice.js";
import { formatDateTime } from "../../utils/formatDate.js";
import { formatOrderAddressLine, formatOrderAddressBlock } from "../../utils/formatAddress.js";
import Badge from "../ui/Badge.jsx";

export default function OrderTable({
  orders = [],
  showCustomer = false,
  showShippingAddress = false,
  showActions = true,
}) {
  if (!orders.length) {
    return <p className="text-sm text-neutral-500">No orders to show.</p>;
  }
  return (
    <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-neutral-100 bg-neutral-50 text-xs font-semibold uppercase text-neutral-500">
          <tr>
            <th className="px-4 py-3">Order</th>
            {showCustomer && <th className="px-4 py-3">Customer</th>}
            {showShippingAddress && <th className="px-4 py-3">Shipping address</th>}
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Total</th>
            <th className="px-4 py-3">Status</th>
            {showActions && <th className="px-4 py-3" />}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {orders.map((o) => {
            const addrLine = formatOrderAddressLine(o.shippingAddress);
            const addrBlock = formatOrderAddressBlock(o.shippingAddress);
            return (
              <tr key={o._id} className="hover:bg-neutral-50/80">
                <td className="px-4 py-3 font-mono text-xs text-neutral-600">
                  {String(o._id).slice(-8).toUpperCase()}
                </td>
                {showCustomer && (
                  <td className="px-4 py-3 text-neutral-700">
                    {o.user?.name || "—"}
                    <br />
                    <span className="text-xs text-neutral-400">{o.user?.email}</span>
                  </td>
                )}
                {showShippingAddress && (
                  <td className="max-w-[220px] px-4 py-3 align-top">
                    <p className="line-clamp-3 text-xs text-neutral-700" title={addrBlock}>
                      {addrLine}
                    </p>
                  </td>
                )}
                <td className="px-4 py-3 text-neutral-600">{formatDateTime(o.createdAt)}</td>
                <td className="px-4 py-3 font-semibold text-neutral-900">{formatPrice(o.totalPrice)}</td>
                <td className="px-4 py-3">
                  <Badge status={o.orderStatus}>{o.orderStatus}</Badge>
                </td>
                {showActions && (
                  <td className="px-4 py-3 text-right">
                    <Link to={`/orders/${o._id}`} className="text-sm font-medium text-orange-500 hover:underline">
                      View
                    </Link>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
