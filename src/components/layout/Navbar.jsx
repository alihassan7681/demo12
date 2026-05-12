import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, ShoppingBag, User, LogOut, LayoutDashboard, Heart, Search } from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";
import { useCart } from "../../hooks/useCart.js";
import { useFavorites } from "../../hooks/useFavorites.js";
import Button from "../ui/Button.jsx";

const linkClass = ({ isActive }) =>
  `text-xs tracking-widest uppercase ${isActive ? "border-b border-[#A98B76] pb-1" : "opacity-80 hover:opacity-100"}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const { cartCount } = useCart();
  const { favoriteCount } = useFavorites();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#d7c7ae] bg-[#F3E4C9]/95 backdrop-blur">
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <nav className="hidden items-center gap-6 md:flex">
          {/* <NavLink to="/" end className={linkClass}>
            Men
          </NavLink>
          <NavLink to="/" className={linkClass}>
            Women
          </NavLink> */}
          <NavLink to="/products?sort=newest" className={linkClass}>
            New Arrivals
          </NavLink>
          <NavLink to="/products" className={linkClass}>
            Shop
          </NavLink>
          <NavLink to="/products" className={linkClass}>
            Collections
          </NavLink>
          {/* <NavLink to="/" className={linkClass}>
            About
          </NavLink> */}
        </nav>

        <Link to="/" className="font-playfair text-5xl font-bold tracking-wide text-[#2C1A0E]" onClick={() => setOpen(false)}>
          SOLE
        </Link>

        <div className="hidden items-center gap-3 md:flex">
          {/* <button type="button" className="rounded-lg p-2 text-[#2C1A0E]/90 hover:bg-[#ead9bf]" aria-label="Search">
            <Search className="h-5 w-5" />
          </button> */}
          <Link to="/profile" className="rounded-lg p-2 text-[#2C1A0E]/90 hover:bg-[#ead9bf]" aria-label="Profile">
            <User className="h-5 w-5" />
          </Link>
          <Link to="/favorites" className="relative rounded-lg p-2 text-[#2C1A0E]/90 hover:bg-[#ead9bf]" title="Favorites">
            <Heart className="h-5 w-5" />
            {favoriteCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A98B76] px-1 text-[10px] font-bold text-white">
                {favoriteCount > 99 ? "99+" : favoriteCount}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative rounded-lg p-2 text-[#2C1A0E]/90 hover:bg-[#ead9bf]" aria-label="Cart">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A98B76] px-1 text-[10px] font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>
          {!isAuthenticated ? (
            <>
              <Link to="/login">
                <Button variant="ghost" className="!py-2 !text-[#2C1A0E] hover:!bg-[#ead9bf]">
                  Log in
                </Button>
              </Link>
              <Link to="/register">
                <Button className="!py-2 !bg-[#A98B76] hover:!bg-[#8f6f5c]">Sign up</Button>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-1">
              {isAdmin && (
                <Link to="/admin" title="Dashboard">
                  <Button variant="ghost" className="!px-2 !py-2" type="button">
                    <LayoutDashboard className="h-5 w-5" />
                  </Button>
                </Link>
              )}
              <span className="max-w-[120px] truncate text-xs text-[#2C1A0E]/70 sm:max-w-none">
                Hi, {user?.name?.split(" ")[0]}
              </span>
              <Button variant="ghost" className="!px-2 !py-2 hover:!bg-[#ead9bf]" type="button" onClick={handleLogout}>
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link to="/favorites" className="relative rounded-lg p-2" onClick={() => setOpen(false)} aria-label="Favorites">
            <Heart className="h-6 w-6" />
            {favoriteCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A98B76] px-1 text-[10px] font-bold text-white">
                {favoriteCount}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative rounded-lg p-2" onClick={() => setOpen(false)}>
            <ShoppingBag className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A98B76] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 text-[#2C1A0E] hover:bg-[#ead9bf]"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#d7c7ae] bg-[#F3E4C9] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {/* <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>
              Men
            </NavLink>
            <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
              Women
            </NavLink> */}
            <NavLink to="/products?sort=newest" className={linkClass} onClick={() => setOpen(false)}>
              New Arrivals
            </NavLink>
            <NavLink to="/products" className={linkClass} onClick={() => setOpen(false)}>
              Shop
            </NavLink>
            <NavLink to="/favorites" className={linkClass} onClick={() => setOpen(false)}>
              My Favourites
            </NavLink>
            {isAuthenticated && (
              <>
                <NavLink to="/orders" className={linkClass} onClick={() => setOpen(false)}>
                  Orders
                </NavLink>
                <NavLink to="/profile" className={linkClass} onClick={() => setOpen(false)}>
                  <span className="inline-flex items-center gap-2">
                    <User className="h-4 w-4" /> Profile
                  </span>
                </NavLink>
              </>
            )}
            {isAdmin && (
              <NavLink to="/admin" className={linkClass} onClick={() => setOpen(false)}>
                Admin
              </NavLink>
            )}
            {!isAuthenticated ? (
              <div className="mt-2 flex flex-col gap-2">
                <Link to="/login" onClick={() => setOpen(false)}>
                  <Button className="w-full !bg-[#A98B76] hover:!bg-[#8f6f5c]">Log in</Button>
                </Link>
                <Link to="/register" onClick={() => setOpen(false)}>
                  <Button variant="secondary" className="w-full !border-[#A98B76] !text-[#2C1A0E] hover:!bg-[#ead9bf]">
                    Sign up
                  </Button>
                </Link>
              </div>
            ) : (
              <Button variant="secondary" className="mt-2 w-full !border-[#A98B76] !text-[#2C1A0E] hover:!bg-[#ead9bf]" type="button" onClick={handleLogout}>
                Log out
              </Button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
