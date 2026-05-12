import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import AdminSidebar from "./AdminSidebar.jsx";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col bg-neutral-50 text-neutral-900 lg:flex-row">
      <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-4 py-3 lg:hidden">
        <span className="font-bold text-neutral-900">Admin</span>
        <button
          type="button"
          className="rounded-lg p-2 hover:bg-neutral-100"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      <div className={`${open ? "block" : "hidden"} lg:block`}>
        <AdminSidebar onNavigate={() => setOpen(false)} />
      </div>
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <Outlet />
      </div>
    </div>
  );
}
