import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  FolderTree,
  Home,
} from "lucide-react";

const base =
  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900";

const navClass = ({ isActive }) =>
  `${base} ${isActive ? "bg-neutral-900 text-white hover:bg-neutral-900 hover:text-white" : ""}`;

export default function AdminSidebar({ onNavigate }) {
  return (
    <aside className="flex w-full flex-col gap-1 border-b border-neutral-200 bg-white p-4 lg:w-56 lg:border-b-0 lg:border-r">
      <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">Admin</p>
      <NavLink to="/admin" end className={navClass} onClick={onNavigate}>
        <LayoutDashboard className="h-4 w-4 shrink-0" />
        Dashboard
      </NavLink>
      <NavLink to="/admin/products" className={navClass} onClick={onNavigate}>
        <Package className="h-4 w-4 shrink-0" />
        Products
      </NavLink>
      <NavLink to="/admin/orders" className={navClass} onClick={onNavigate}>
        <ShoppingCart className="h-4 w-4 shrink-0" />
        Orders
      </NavLink>
      <NavLink to="/admin/users" className={navClass} onClick={onNavigate}>
        <Users className="h-4 w-4 shrink-0" />
        Users
      </NavLink>
      <NavLink to="/admin/categories" className={navClass} onClick={onNavigate}>
        <FolderTree className="h-4 w-4 shrink-0" />
        Categories
      </NavLink>
      <div className="mt-4 border-t border-neutral-100 pt-4">
        <NavLink to="/" className={navClass} onClick={onNavigate}>
          <Home className="h-4 w-4 shrink-0" />
          Storefront
        </NavLink>
      </div>
    </aside>
  );
}
