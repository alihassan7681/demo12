import { Trash2 } from "lucide-react";
import { formatPrice } from "../../utils/formatPrice.js";
import Button from "../ui/Button.jsx";

export default function CartItem({ line, onQty, onRemove }) {
  const img = line.product?.images?.[0];
  return (
    <div className="flex gap-4 rounded-xl border border-neutral-200 bg-white p-4">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
        {img ? <img src={img} alt="" className="h-full w-full object-cover" /> : null}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-orange-500">{line.product?.brand}</p>
        <h3 className="font-semibold text-neutral-900">{line.product?.name}</h3>
        <p className="text-sm text-neutral-500">Size {line.size}</p>
        <p className="mt-1 text-sm font-bold text-neutral-900">{formatPrice(line.price)} each</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-lg border border-neutral-200">
            <button
              type="button"
              className="px-3 py-1.5 text-sm font-medium hover:bg-neutral-50"
              onClick={() => onQty(line.quantity - 1)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="min-w-[2rem] text-center text-sm font-semibold">{line.quantity}</span>
            <button
              type="button"
              className="px-3 py-1.5 text-sm font-medium hover:bg-neutral-50"
              onClick={() => onQty(line.quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <Button
            type="button"
            variant="ghost"
            className="!p-2 text-red-600 hover:bg-red-50"
            onClick={onRemove}
            aria-label="Remove item"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="hidden text-right sm:block">
        <p className="text-sm text-neutral-500">Subtotal</p>
        <p className="text-lg font-bold text-neutral-900">{formatPrice(line.price * line.quantity)}</p>
      </div>
    </div>
  );
}
