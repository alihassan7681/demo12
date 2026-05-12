import { formatPrice } from "../../utils/formatPrice.js";
import Button from "../ui/Button.jsx";

export default function CartSummary({
  subtotal,
  tax,
  shipping,
  total,
  onCheckout,
  checkoutLabel = "Checkout",
  disabled,
  showCheckoutButton = true,
}) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
      <h2 className="text-lg font-bold text-neutral-900">Order summary</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between text-neutral-600">
          <dt>Subtotal</dt>
          <dd className="font-medium text-neutral-900">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between text-neutral-600">
          <dt>Tax (est.)</dt>
          <dd className="font-medium text-neutral-900">{formatPrice(tax)}</dd>
        </div>
        <div className="flex justify-between text-neutral-600">
          <dt>Shipping</dt>
          <dd className="font-medium text-neutral-900">{formatPrice(shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-neutral-200 pt-3 text-base font-bold text-neutral-900">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      {showCheckoutButton && (
        <Button type="button" className="mt-6 w-full" onClick={onCheckout} disabled={disabled}>
          {checkoutLabel}
        </Button>
      )}
    </div>
  );
}
