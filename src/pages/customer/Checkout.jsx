import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios.js";
import { useCart } from "../../hooks/useCart.js";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import CartSummary from "../../components/cart/CartSummary.jsx";

const TAX_RATE = 0.08;
const SHIPPING_FLAT = 5.99;

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
    country: "",
  });
  const [errors, setErrors] = useState({});

  const tax = Math.round(cartTotal * TAX_RATE * 100) / 100;
  const shipping = cart.length ? SHIPPING_FLAT : 0;
  const total = cartTotal + tax + shipping;

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.phone.trim()) e.phone = "Required";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.province.trim()) e.province = "Required";
    if (!form.postalCode.trim()) e.postalCode = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = async (ev) => {
    ev.preventDefault();
    if (!cart.length) {
      toast.error("Cart is empty");
      return;
    }
    if (!validate()) {
      toast.error("Please fix the form");
      return;
    }
    setLoading(true);
    try {
      const shippingAddress = {
        street: `${form.name.trim()} | ${form.phone.trim()}\n${form.address.trim()}`,
        city: form.city.trim(),
        state: form.province.trim(),
        zip: form.postalCode.trim(),
        country: form.country.trim() || "—",
      };
      const { data } = await api.post("/orders", {
        orderItems: cart.map((l) => ({
          product: l.productId,
          qty: l.quantity,
          size: l.size,
        })),
        shippingAddress,
        paymentMethod: "COD",
        taxPrice: tax,
        shippingPrice: shipping,
      });
      if (!data.success) throw new Error(data.message || "Order failed");
      clearCart();
      toast.success("Order placed!");
      navigate(`/orders/${data.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Order failed");
    } finally {
      setLoading(false);
    }
  };

  if (!cart.length) {
    return (
      <div className="py-12 text-center text-neutral-600">
        <p>Your cart is empty.</p>
        <Button type="button" className="mt-4" onClick={() => navigate("/products")}>
          Browse products
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black text-neutral-900">Checkout</h1>
      <p className="mt-1 text-sm text-neutral-500">Cash on delivery only</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <form onSubmit={placeOrder} className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-neutral-900">Shipping</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Full name"
              value={form.name}
              error={errors.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <Input
              label="Phone"
              value={form.phone}
              error={errors.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            />
          </div>
          <Input
            label="Street address"
            value={form.address}
            error={errors.address}
            onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="City"
              value={form.city}
              error={errors.city}
              onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
            />
            <Input
              label="Province / State"
              value={form.province}
              error={errors.province}
              onChange={(e) => setForm((f) => ({ ...f, province: e.target.value }))}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Postal code"
              value={form.postalCode}
              error={errors.postalCode}
              onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))}
            />
            <Input
              label="Country"
              value={form.country}
              onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
            />
          </div>
          <div className="rounded-xl border border-neutral-100 bg-neutral-50 p-4 text-sm text-neutral-600">
            <p className="font-semibold text-neutral-900">Payment</p>
            <p className="mt-1">You&apos;ll pay with cash when your order arrives.</p>
          </div>
          <Button type="submit" className="w-full sm:w-auto" disabled={loading}>
            {loading ? "Placing order…" : "Place order"}
          </Button>
        </form>
        <CartSummary
          subtotal={cartTotal}
          tax={tax}
          shipping={shipping}
          total={total}
          showCheckoutButton={false}
        />
      </div>
    </div>
  );
}
