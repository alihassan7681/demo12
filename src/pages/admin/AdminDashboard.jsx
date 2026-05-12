import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DollarSign, Package, ShoppingCart, Users } from "lucide-react";
import api from "../../api/axios.js";
import { formatPrice } from "../../utils/formatPrice.js";
import StatsCard from "../../components/admin/StatsCard.jsx";
import SalesChart from "../../components/admin/SalesChart.jsx";
import OrderTable from "../../components/admin/OrderTable.jsx";
import Spinner from "../../components/ui/Spinner.jsx";

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [lowStock, setLowStock] = useState([]);
  const [productCount, setProductCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [dash, prods, prodsMeta] = await Promise.all([
          api.get("/admin/dashboard"),
          api.get("/admin/products?limit=100"),
          api.get("/admin/products?limit=1"),
        ]);
        setData(dash.data.data);
        const list = prods.data.data || [];
        setLowStock(list.filter((p) => p.stock < 10).slice(0, 8));
        setProductCount(prodsMeta.data.pagination?.total ?? list.length);
      } catch {
        setData(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  if (!data) {
    return <p className="text-neutral-600">Could not load dashboard.</p>;
  }

  const recent = (data.recentOrders || []).slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-playfair text-4xl font-semibold text-neutral-900">Dashboard</h1>
        <p className="text-sm opacity-70">Overview of your store</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Total revenue" value={formatPrice(data.totalRevenue)} icon={DollarSign} />
        <StatsCard title="Orders" value={String(data.totalOrders)} icon={ShoppingCart} />
        <StatsCard title="Users" value={String(data.totalUsers)} icon={Users} />
        <StatsCard title="Products" value={String(productCount)} icon={Package} hint="Catalog size" />
      </div>

      <SalesChart data={data.monthlySales || []} />

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-neutral-900">Recent orders</h2>
            <Link to="/admin/orders" className="text-sm font-semibold text-[#A98B76] hover:underline">
              View all
            </Link>
          </div>
          <OrderTable orders={recent} showCustomer showShippingAddress showActions={false} />
        </div>
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-neutral-900">Low stock</h2>
            <Link to="/admin/products" className="text-sm font-semibold text-[#A98B76] hover:underline">
              Manage
            </Link>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white">
            <ul className="divide-y divide-neutral-100">
              {lowStock.length === 0 && <li className="px-4 py-6 text-sm text-neutral-500">All products well stocked.</li>}
              {lowStock.map((p) => (
                <li key={p._id} className="flex items-center gap-3 px-4 py-3">
                  <div className="h-12 w-12 overflow-hidden rounded-lg bg-neutral-100">
                    {p.images?.[0] ? <img src={p.images[0]} alt="" className="h-full w-full object-cover" /> : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-neutral-900">{p.name}</p>
                    <p className="text-xs text-neutral-500">{p.brand}</p>
                  </div>
                  <span className="text-sm font-bold text-red-600">{p.stock} left</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
