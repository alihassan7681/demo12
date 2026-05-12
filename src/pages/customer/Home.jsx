import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios.js";

const heroImg =
  "https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_1.5/h_382,c_limit/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/c34290d9-9acd-4320-ad17-61553322a8bb/VICTORY+PRO+4.png";

const bannerImgLeft =
  "https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/if_w_gt_800,w_800/global_football_is_the_muse_originals_ss26_launch_hp_catlp_card_teaser_d_de5965e12d.jpg";
const bannerImgRight =
  "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/dca26eec-7214-47d6-a844-a36b4cf1cb5e/M+NK+DF+NAC+FLC+SHORT.png";

const values = [
  { title: "Handcrafted", desc: "Handcrafted by skilled artisans and made to last." },
  { title: "Sustainable", desc: "Sustainable is a commitment and sustainable to be practiced." },
  { title: "Premium Leather", desc: "Premium Leather is correctly used with premium materials." },
];

const tagForIndex = (i) => (i === 0 ? "The Weekend" : i === 1 ? "Business Casual" : "Evening Chic");

const money = (value) => {
  const n = Number(value);
  if (Number.isNaN(n)) return "PKR —";
  return `PKR ${n.toFixed(2)}`;
};

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const f = await api.get("/products/featured");
        if (!cancelled) setFeatured((f.data.data || []).slice(0, 3));
      } catch {
        if (!cancelled) setFeatured([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto max-w-[980px] space-y-10 pb-10">
      <section className="rounded-2xl bg-[#efe0c7] p-6 md:p-8">
        <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="font-playfair text-5xl font-semibold leading-[0.95] tracking-tight md:text-6xl">
              CRAFTED
              <br />
              FOR YOU
            </h1>
            <p className="mt-4 max-w-sm text-sm opacity-80">
              Discover timeless design and exceptional comfort.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="rounded-full bg-[#A98B76] px-6 py-2 text-xs font-semibold text-white shadow-sm"
              >
                SHOP NOW
              </Link>
              <Link to="/products" className="rounded-full border border-[#A98B76] px-6 py-2 text-xs">
                EXPLORE COLLECTIONS
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl bg-[#ead9bf]">
            <img src={heroImg} alt="" className="h-[280px] w-full object-cover md:h-[340px]" />
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-[#efe0c7] p-6">
        <h2 className="font-playfair text-xl font-semibold tracking-wide md:text-2xl">
          SHOP BY CATEGORY
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {[
            { name: "Formal Shoes", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=80", count: "245+", id: "formal-shoes" },
            { name: "Casual Sneakers", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=400&q=80", count: "189+", id: "casual-sneakers" },
            { name: "Sports Shoes", img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=400&q=80", count: "156+", id: "sports-shoes" },
            { name: "Boots", img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80", count: "98+", id: "boots" },
            { name: "Loafers", img: "https://shoesrepublic.pk/cdn/shop/files/E39AE909-066A-4F04-BE8D-65A54D131A1E.jpg?v=1769275955&width=2048", count: "87+", id: "loafers" },
            { name: "Sandals", img: "https://starlet.pk/cdn/shop/files/p42_e86701c0-0a3d-4433-8045-6e175e72431c.jpg?v=1772271351", count: "76+", id: "sandals" },
            { name: "Running Shoes", img: "https://hips.hearstapps.com/hmg-prod/images/run-lightweight-running-shoes-682b51023eccc.jpg?crop=0.670xw:1.00xh;0.0994xw,0&resize=1200:*", count: "134+", id: "running-shoes" },
            { name: "Dress Shoes", img: "https://m.media-amazon.com/images/I/91C1fFSnQ6L._AC_UY900_.jpg", count: "92+", id: "dress-shoes" }
          ].map((category, idx) => (
            <Link key={idx} to={`/products?category=${category.id}`} className="group block">
              <div className="relative overflow-hidden rounded-xl bg-[#F3E4C9]">
                <img src={category.img} alt={category.name} className="h-32 w-full object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 text-white">
                  <p className="text-sm font-semibold">{category.name}</p>
                  <p className="text-xs opacity-90">{category.count} Items</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-[#efe0c7] p-6">
        <h2 className="font-playfair text-xl font-semibold tracking-wide md:text-2xl">
          FEATURED COLLECTION
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {(loading ? Array.from({ length: 3 }) : featured).map((p, idx) => {
            if (loading) {
              return (
                <div key={idx} className="rounded-xl bg-[#F3E4C9] p-3">
                  <div className="h-32 animate-pulse rounded-lg bg-[#ead9bf]" />
                  <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-[#ead9bf]" />
                  <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-[#ead9bf]" />
                </div>
              );
            }
            const img = p.images?.[0];
            const title = p.name;
            const price = p.discountPrice ?? p.price;
            return (
              <article key={p._id} className="rounded-xl bg-[#F3E4C9] p-3">
                <span className="inline-block rounded-full bg-[#BABF94] px-3 py-1 text-[10px]">
                  {tagForIndex(idx)}
                </span>
                <div className="mt-2 overflow-hidden rounded-lg bg-[#ead9bf]">
                  <img src={'https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/if_w_gt_800,w_800/orig_ss26_march_adistar_xlg_ca_tcc_01_d_de613726e4.jpg'} alt="" className="h-36 w-full object-cover" />
                </div>
                <p className="mt-3 font-playfair text-lg">{title}</p>
                <p className="text-xs opacity-75">{money(price)}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl bg-[#efe0c7] p-6">
        <h2 className="font-playfair text-xl font-semibold tracking-wide md:text-2xl">
          TRENDING NOW
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {[
            { name: "Classic Leather Oxford", price: 189.99, rating: 4.8, reviews: 234, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=80" },
            { name: "Urban Sneaker Pro", price: 129.99, rating: 4.6, reviews: 189, img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=400&q=80" },
            { name: "Athletic Runner X", price: 159.99, rating: 4.9, reviews: 312, img: "https://i.ytimg.com/vi/CPEQ9ofwLTs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCUKm4_OOtZ8lVCDzu-rtioz42jeg" },
            { name: "Chelsea Boot Elite", price: 219.99, rating: 4.7, reviews: 156, img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=400&q=80" }
          ].map((product, idx) => (
            <Link key={idx} to={`/products/${idx + 1}`} className="group">
              <div className="rounded-xl bg-[#F3E4C9] p-3 transition-transform duration-300 group-hover:scale-105">
                <div className="relative overflow-hidden rounded-lg bg-[#ead9bf]">
                  <img src={product.img} alt={product.name} className="h-28 w-full object-cover" />
                  <span className="absolute left-2 top-2 rounded-full bg-red-500 px-2 py-1 text-[10px] font-semibold text-white">HOT</span>
                </div>
                <p className="mt-3 text-sm font-medium">{product.name}</p>
                <p className="text-xs font-semibold text-[#A98B76]">{money(product.price)}</p>
                <div className="mt-1 flex items-center gap-1">
                  <span className="text-[10px] text-yellow-600">★</span>
                  <span className="text-[10px]">{product.rating}</span>
                  <span className="text-[10px] opacity-60">({product.reviews})</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl bg-[#A98B76] text-[#F3E4C9]">
        <div className="grid md:grid-cols-[1fr_1.2fr_1fr]">
          <img src={bannerImgLeft} alt="" className="hidden h-full w-full object-cover md:block" />
          <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
            <p className="font-playfair text-xl tracking-wide">NEW SEASON. NEW STEPS.</p>
            <p className="mt-1 font-playfair text-2xl">DISCOVER THE LATEST</p>
            <p className="font-playfair text-2xl">COLLECTION.</p>
          </div>
          <img src={bannerImgRight} alt="" className="hidden h-full w-full object-cover md:block" />
        </div>
      </section>

      <section className="rounded-2xl bg-[#efe0c7] p-6 text-center">
        <h3 className="font-playfair text-lg tracking-wide md:text-xl">BRAND VALUES</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title}>
              <p className="font-playfair text-base font-semibold">{v.title}</p>
              <p className="mt-2 text-xs opacity-80">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-[#efe0c7] p-6">
        <h3 className="font-playfair text-lg tracking-wide md:text-xl">SEASONAL COLLECTIONS</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            {
              season: "SUMMER 2026",
              title: "Light & Breezy",
              desc: "Perfect for warm weather adventures",
              img: "https://hips.hearstapps.com/hmg-prod/images/run-lightweight-running-shoes-682b51023eccc.jpg?crop=0.670xw:1.00xh;0.0994xw,0&resize=1200:*",
              products: "45+ Items"
            },
            {
              season: "AUTUMN ESSENTIALS",
              title: "Cozy & Comfortable",
              desc: "Stay warm with our latest fall collection",
              img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80",
              products: "38+ Items"
            },
            {
              season: "WINTER READY",
              title: "Warm & Waterproof",
              desc: "Brave the elements in style",
              img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
              products: "52+ Items"
            }
          ].map((collection, idx) => (
            <Link key={idx} to="/products" className="group">
              <div className="relative overflow-hidden rounded-xl bg-[#F3E4C9]">
                <img src={collection.img} alt={collection.season} className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-xs font-semibold tracking-wider opacity-90">{collection.season}</p>
                  <p className="mt-1 text-lg font-bold">{collection.title}</p>
                  <p className="text-xs opacity-90">{collection.desc}</p>
                  <p className="mt-2 text-xs font-semibold">{collection.products}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-[#efe0c7] p-6 text-center">
        <h3 className="font-playfair text-lg tracking-wide md:text-xl">BRAND VALUES</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title}>
              <p className="font-playfair text-base font-semibold">{v.title}</p>
              <p className="mt-2 text-xs opacity-80">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-[#efe0c7] p-6 overflow-hidden">
        <h3 className="text-center font-playfair text-lg tracking-wide md:text-xl">TESTIMONIALS</h3>
        
        {/* First row - moving right to left */}
        <div className="mt-6 relative overflow-hidden">
          <div className="flex animate-slide-left">
            {[
              { name: "Ahmed Khan", location: "Karachi", text: "Amazing quality shoes! The leather is premium and comfort is unmatched." },
              { name: "Sara Ahmed", location: "Lahore", text: "Best shoe shopping experience. Fast delivery and excellent customer service." },
              { name: "Ali Raza", location: "Islamabad", text: "Perfect fit and great style. I've bought 3 pairs already!" },
              { name: "Fatima Sheikh", location: "Peshawar", text: "Outstanding collection of formal shoes. Perfect for office wear." },
              { name: "Bilal Malik", location: "Faisalabad", text: "Great prices and authentic products. Highly recommended!" }
            ].map((testimonial, i) => (
              <div key={i} className="min-w-[280px] mx-3 rounded-xl bg-[#F3E4C9] p-4">
                <div className="text-xs tracking-widest opacity-70">★★★★★</div>
                <p className="mt-3 text-xs opacity-80">
                  "{testimonial.text}"
                </p>
                <p className="mt-4 text-xs font-semibold">{testimonial.name}</p>
                <p className="text-[10px] opacity-70">{testimonial.location}</p>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {[
              { name: "Ahmed Khan", location: "Karachi", text: "Amazing quality shoes! The leather is premium and comfort is unmatched." },
              { name: "Sara Ahmed", location: "Lahore", text: "Best shoe shopping experience. Fast delivery and excellent customer service." },
              { name: "Ali Raza", location: "Islamabad", text: "Perfect fit and great style. I've bought 3 pairs already!" },
              { name: "Fatima Sheikh", location: "Peshawar", text: "Outstanding collection of formal shoes. Perfect for office wear." },
              { name: "Bilal Malik", location: "Faisalabad", text: "Great prices and authentic products. Highly recommended!" }
            ].map((testimonial, i) => (
              <div key={`duplicate-${i}`} className="min-w-[280px] mx-3 rounded-xl bg-[#F3E4C9] p-4">
                <div className="text-xs tracking-widest opacity-70">★★★★★</div>
                <p className="mt-3 text-xs opacity-80">
                  "{testimonial.text}"
                </p>
                <p className="mt-4 text-xs font-semibold">{testimonial.name}</p>
                <p className="text-[10px] opacity-70">{testimonial.location}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Second row - moving left to right */}
        <div className="mt-4 relative overflow-hidden">
          <div className="flex animate-slide-right">
            {[
              { name: "Mariam Saeed", location: "Rawalpindi", text: "Beautiful designs and comfortable fit. Love my new sneakers!" },
              { name: "Usman Tariq", location: "Multan", text: "Excellent quality running shoes. Perfect for my daily workout." },
              { name: "Zainab Ali", location: "Quetta", text: "Elegant formal shoes that get compliments every time I wear them." },
              { name: "Hamza Khan", location: "Sialkot", text: "Great value for money. The quality exceeds expectations." },
              { name: "Ayesha Malik", location: "Gujranwala", text: "Fast shipping and amazing customer support. Will shop again!" }
            ].map((testimonial, i) => (
              <div key={i} className="min-w-[280px] mx-3 rounded-xl bg-[#F3E4C9] p-4">
                <div className="text-xs tracking-widest opacity-70">★★★★★</div>
                <p className="mt-3 text-xs opacity-80">
                  "{testimonial.text}"
                </p>
                <p className="mt-4 text-xs font-semibold">{testimonial.name}</p>
                <p className="text-[10px] opacity-70">{testimonial.location}</p>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {[
              { name: "Mariam Saeed", location: "Rawalpindi", text: "Beautiful designs and comfortable fit. Love my new sneakers!" },
              { name: "Usman Tariq", location: "Multan", text: "Excellent quality running shoes. Perfect for my daily workout." },
              { name: "Zainab Ali", location: "Quetta", text: "Elegant formal shoes that get compliments every time I wear them." },
              { name: "Hamza Khan", location: "Sialkot", text: "Great value for money. The quality exceeds expectations." },
              { name: "Ayesha Malik", location: "Gujranwala", text: "Fast shipping and amazing customer support. Will shop again!" }
            ].map((testimonial, i) => (
              <div key={`duplicate-${i}`} className="min-w-[280px] mx-3 rounded-xl bg-[#F3E4C9] p-4">
                <div className="text-xs tracking-widest opacity-70">★★★★★</div>
                <p className="mt-3 text-xs opacity-80">
                  "{testimonial.text}"
                </p>
                <p className="mt-4 text-xs font-semibold">{testimonial.name}</p>
                <p className="text-[10px] opacity-70">{testimonial.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-[#A98B76] p-6 text-center text-[#F3E4C9]">
        <h3 className="font-playfair text-lg tracking-wide md:text-xl">JOIN OUR NEWSLETTER</h3>
        <p className="mt-2 text-sm opacity-90">Get exclusive offers and be the first to know about new arrivals</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <input
            type="email"
            placeholder="Enter your email address"
            className="rounded-full px-4 py-2 text-sm text-[#333] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F3E4C9]"
          />
          <button className="rounded-full bg-[#F3E4C9] px-6 py-2 text-sm font-semibold text-[#A98B76] transition-colors hover:bg-[#e5d4b8]">
            SUBSCRIBE
          </button>
        </div>
      </section>

     
    </div>
  );
}