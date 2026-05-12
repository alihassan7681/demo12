import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";
import { useCart } from "../../hooks/useCart.js";
import CartItem from "../../components/cart/CartItem.jsx";
import CartSummary from "../../components/cart/CartSummary.jsx";

const TAX_RATE = 0.08;
const SHIPPING_FLAT = 5.99;

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const tax = Math.round(cartTotal * TAX_RATE * 100) / 100;
  const shipping = cart.length ? SHIPPING_FLAT : 0;
  const total = cartTotal + tax + shipping;

  const checkout = () => {
    if (isAuthenticated) navigate("/checkout");
    else navigate("/login", { state: { from: "/checkout" } });
  };

  if (!cart.length) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#ccb79d] bg-[#efe0c7] text-[#A98B76]">
          <ShoppingBag className="h-12 w-12" strokeWidth={1.25} />
        </div>
        <h1 className="mt-6 font-playfair text-4xl font-semibold">MY CART</h1>
        <p className="mt-2 text-sm opacity-70">Browse the shop and add your favorite pairs.</p>
        <Link
          to="/products"
          className="mt-8 inline-flex rounded-xl bg-[#A98B76] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8f6f5c]"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-playfair text-4xl font-semibold">MY CART</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cart.map((line) => (
            <CartItem
              key={`${line.productId}-${line.size}`}
              line={line}
              onQty={(q) => {
                if (q < 1) removeFromCart(line.productId, line.size);
                else updateQuantity(line.productId, line.size, q);
              }}
              onRemove={() => removeFromCart(line.productId, line.size)}
            />
          ))}
        </div>
        <CartSummary
          subtotal={cartTotal}
          tax={tax}
          shipping={shipping}
          total={total}
          onCheckout={checkout}
          checkoutLabel={isAuthenticated ? "Proceed to checkout" : "Log in to checkout"}
        />
      </div>
    </div>
  );
}
