import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#d7c7ae] bg-[#2C1A0E] text-[#F3E4C9]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="font-playfair text-4xl">SOLE</p>
          <p className="mt-2 text-xs opacity-80">Customer service</p>
          <p className="mt-1 text-xs opacity-80">123 Luxury Lane</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest opacity-90">Shop</p>
          <ul className="mt-3 space-y-2 text-xs opacity-85">
            <li>
              <Link to="/products" className="hover:underline">
                All products
              </Link>
            </li>
            <li>
              <Link to="/favorites" className="hover:underline">
                Favorites
              </Link>
            </li>
            <li>
              <Link to="/products?category=running-shoes" className="hover:underline">
                Running
              </Link>
            </li>
            <li>
              <Link to="/products?category=casual-sneakers" className="hover:underline">
                Casual
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest opacity-90">About</p>
          <ul className="mt-3 space-y-2 text-xs opacity-85">
            <li>
              <span>About us</span>
            </li>
            <li>
              <span>Shipping & Returns</span>
            </li>
            <li>
              <span>Privacy Policy</span>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest opacity-90">Newsletter signup</p>
          <div className="mt-3 flex overflow-hidden rounded border border-[#BFA28C]/70">
            <input
              placeholder="Enter your email"
              className="w-full bg-transparent px-3 py-2 text-xs placeholder:text-[#F3E4C9]/60 focus:outline-none"
            />
            <button className="bg-[#A98B76] px-4 text-xs font-semibold text-white">→</button>
          </div>
          <ul className="mt-4 space-y-2 text-xs opacity-85">
            <li>
              <Link to="/cart" className="hover:underline">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/orders" className="hover:underline">
                Orders
              </Link>
            </li>
            <li>
              <Link to="/profile" className="hover:underline">
                Profile
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#3a2413] py-4 text-center text-xs opacity-75">
        © {new Date().getFullYear()} SOLE. All rights reserved.
      </div>
    </footer>
  );
}
