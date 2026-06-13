import { useState, useMemo } from "react";
import { Header } from "./components/Header";
import { CartDrawer } from "./components/CartDrawer";
import { ProductCard } from "./components/ProductCard";
import { ArrowRight, TrendingUp, Shield, RotateCcw, Headphones, ChevronRight } from "lucide-react";


interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  badge?: string;
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const PRODUCTS: Product[] = [
  {
  id: 19,
  name: "Premium Leather Crossbody Bag",
  brand: "WildHorn",
  price: 79.99,
  originalPrice: 109.99,
  rating: 4.6,
  reviews: 380,
  image: "https://www.wildhorn.in/cdn/shop/products/wildhorn-r-crossbody-bags-for-women-premium-leather-vintage-fashion-purse-with-adjustable-strap-wildhorn-20176.jpg?v=1769852460",
  category: "Fashion",
  badge: "NEW",
},
  {
  id: 18,
  name: "Classic White Dress Shirt",
  brand: "Louis Philippe",
  price: 39.99,
  originalPrice: 59.99,
  rating: 4.5,
  reviews: 260,
  image: "https://imagescdn.louisphilippe.com/img/app/product/8/899359-22182730.png?auto=format&w=390",
  category: "Fashion",
  badge: "FORMAL",
},
  {
  id: 3,
  name: "Tailored Camel Coat",
  brand: "M&S Studio",
  price: 129.99,
  originalPrice: 179.99,
  rating: 4.7,
  reviews: 185,
  image: "https://assets.digitalcontent.marksandspencer.app/images/w_2560,q_auto,f_auto/MS_10_T83_8582L_M0_X_EC_0/Single-Breasted-Crest-Button-Tailored-Coat",
  category: "Fashion",
  badge: "NEW",
},
  {
  id: 17,
  name: "Wireless Noise-Cancelling Headphones",
  brand: "Sony",
  price: 249.99,
  originalPrice: 299.99,
  rating: 4.8,
  reviews: 890,
  image: "https://cdn.thewirecutter.com/wp-content/media/2025/05/BEST-NOISE-CANCELLING-HEADPHONES-8246-3x2-1.jpg?auto=webp&quality=75&crop=3:2&width=1024",
  category: "Electronics",
  badge: "TOP RATED",
},
  {
  id: 5,
  name: "Pro Studio Microphone Setup",
  brand: "AudioArray",
  price: 149.99,
  originalPrice: 199.99,
  rating: 4.8,
  reviews: 230,
  image: "https://audioarray.in/cdn/shop/files/51Oyw7ZrF3L_f4f95042-4fcd-458a-8232-e0702682fda7.jpg?v=1757339542&width=500",
  category: "Electronics",
  badge: "PRO",
},
  {
  id: 16,
  name: "Nike Air Max Training Shoes",
  brand: "Nike",
  price: 149.99,
  originalPrice: 179.99,
  rating: 4.7,
  reviews: 520,
  image: "https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/5/3/5324c8eNike-FZ4110-011_1.jpg?rnd=20200526195200&tr=w-1536",
  category: "Footwear",
  badge: "BESTSELLER",
},
  {
  id: 15,
  name: "Minimalist Running Sneakers",
  brand: "VivoBarefoot",
  price: 129.99,
  originalPrice: 159.99,
  rating: 4.6,
  reviews: 280,
  image: "https://cdn.outsideonline.com/wp-content/uploads/2022/11/vivobarefoot_primus_lite_knit_h.jpg?width=730",
  category: "Footwear",
  badge: "NEW",
},
  {
  id: 8,
  name: "Modern Living Room Set",
  brand: "Estre",
  price: 999.99,
  originalPrice: 1399.99,
  rating: 4.8,
  reviews: 420,
  image: "https://www.estre.in/cdn/shop/files/1-min_fc2e5569-9bfc-4765-9cff-9f0a0cfa719f.png?v=1743762874",
  category: "Home & Furniture",
  badge: "LUXURY",
},
  {
  id: 9,
  name: "Scandinavian Dining Table",
  brand: "Pommier Furniture",
  price: 699.99,
  originalPrice: 899.99,
  rating: 4.7,
  reviews: 260,
  image: "https://img.archiexpo.com/images_ae/photo-g/4604416-19226203.jpg",
  category: "Home & Furniture",
  badge: "MODERN",
},
  {
  id: 10,
  name: "Structured Tote Bag Collection",
  brand: "Pantaloons",
  price: 59.99,
  originalPrice: 89.99,
  rating: 4.6,
  reviews: 410,
  image: "https://imagescdn.pantaloons.com/img/app/product/1/1135528-20350768.jpg?auto=format&w=450",
  category: "Fashion",
  badge: "TRENDING",
},
  {
  id: 11,
  name: "Desert Trek Boot",
  brand: "Clarks",
  price: 119.99,
  originalPrice: 149.99,
  rating: 4.7,
  reviews: 520,
  image: "https://images-cdn.ubuy.co.in/659aef04a644b17e1f7c3d08-clarks-originals-desert-trek-boots.jpg",
  category: "Footwear",
  badge: "CLASSIC",
},
  {
  id: 9,
  name: "Cozy Living Space Décor Set",
  brand: "HomeStyle",
  price: 499.99,
  originalPrice: 699.99,
  rating: 4.7,
  reviews: 310,
  image: "https://hips.hearstapps.com/hmg-prod/images/cozy-living-room-ideas-2021-meacham-304-v2-1668806681.jpg?crop=0.850xw:1.00xh;0.125xw,0",
  category: "Home & Furniture",
  badge: "COZY",
},
];

const CATEGORIES = [
  { name: "Fashion", count: 4, image: "https://images.unsplash.com/photo-1589363460779-cd717d2ed8fa?w=400&h=300&fit=crop&auto=format", color: "#f4e4e1" },
  { name: "Electronics", count: 2, image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop&auto=format", color: "#e1e8f4" },
  { name: "Footwear", count: 3, image: "https://images.unsplash.com/photo-1605523741177-cd660595c2cf?w=400&h=300&fit=crop&auto=format", color: "#e8f4e1" },
  { name: "Home & Living", count: 3, image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=400&h=300&fit=crop&auto=format", color: "#f4f0e1" },
];

const FEATURES = [
  { icon: Shield, title: "Secure Payments", desc: "256-bit SSL encryption on all transactions" },
  { icon: RotateCcw, title: "30-Day Returns", desc: "Hassle-free returns, no questions asked" },
  { icon: TrendingUp, title: "Quality Assured", desc: "Every product is curated and verified" },
  { icon: Headphones, title: "24/7 Support", desc: "Real humans ready to help anytime" },
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;
    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, quantity: 1, image: `${product.image}?w=200&h=200&fit=crop&auto=format` }];
    });
  };

  const handleUpdateQuantity = (id: number, delta: number) => {
    setCartItems((prev) =>
      prev.map((i) => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i)
    );
  };

  const handleRemove = (id: number) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat !== "All") {
      document.getElementById("products-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* MARKER-MAKE-KIT-INVOKED */}
      <Header
        cartItems={cartItems}
        onCartOpen={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemove}
      />

      {/* Hero */}
      {!searchQuery && activeCategory === "All" && (
        <section className="relative overflow-hidden" style={{ minHeight: "520px" }}>
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(135deg, #1a1a1a 0%, #2d2020 60%, #3d2020 100%)",
            }}
          />
          <img
            src="https://images.unsplash.com/photo-1763069228076-c7e3995e1769?w=1400&h=600&fit=crop&auto=format"
            alt="Fashion hero"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: 0.25, mixBlendMode: "luminosity" }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-white">
              <p className="mb-4" style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", color: "#f4b8b4" }}>
                SUMMER COLLECTION 2026
              </p>
              <h1
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "clamp(2.5rem, 6vw, 4rem)",
                  lineHeight: 1.1,
                  fontWeight: 400,
                }}
              >
                Curated for
                <br />
                <span style={{ color: "#f4b8b4", fontStyle: "italic" }}>Modern Living</span>
              </h1>
              <p className="mt-6 text-white/70" style={{ fontSize: "1rem", maxWidth: "440px", lineHeight: 1.7 }}>
                Discover our hand-picked selection of fashion, electronics, and lifestyle products
                — designed for people who care about quality.
              </p>
              <div className="flex gap-3 mt-8 flex-wrap">
                <button
                  onClick={() => document.getElementById("products-section")?.scrollIntoView({ behavior: "smooth" })}
                  className="flex items-center gap-2 px-6 py-3 rounded-full text-foreground font-semibold hover:opacity-90 transition-all"
                  style={{ background: "white", fontSize: "0.875rem" }}
                >
                  Shop Now <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => handleCategoryChange("Fashion")}
                  className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white hover:bg-white/10 transition-all"
                  style={{ fontSize: "0.875rem" }}
                >
                  Browse Fashion <ChevronRight size={16} />
                </button>
              </div>
              <div className="flex gap-8 mt-10 pt-8 border-t border-white/20">
                {[["12K+", "Happy Customers"], ["4.8★", "Avg Rating"], ["500+", "Premium Brands"]].map(([val, label]) => (
                  <div key={label}>
                    <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.5rem", color: "white" }}>{val}</p>
                    <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      {!searchQuery && activeCategory === "All" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-muted-foreground mb-1" style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Shop By</p>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.75rem", fontWeight: 400 }}>Category</h2>
            </div>
            <button className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1" style={{ fontSize: "0.875rem" }}>
              View all <ChevronRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => handleCategoryChange(cat.name)}
                className="group relative rounded-2xl overflow-hidden text-left hover:-translate-y-1 transition-all duration-300"
                style={{ aspectRatio: "3/2", background: cat.color }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{ opacity: 0.7 }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)" }} />
                <div className="absolute bottom-3 left-3 text-white">
                  <p style={{ fontWeight: 700, fontSize: "0.95rem" }}>{cat.name}</p>
                  <p style={{ fontSize: "0.7rem", opacity: 0.8 }}>{cat.count} products</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Products */}
      <section id="products-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <p className="text-muted-foreground mb-1" style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {searchQuery ? `Results for "${searchQuery}"` : activeCategory === "All" ? "Featured" : activeCategory}
            </p>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.75rem", fontWeight: 400 }}>
              {searchQuery ? `${filteredProducts.length} Products Found` : activeCategory === "All" ? "Our Products" : `Shop ${activeCategory}`}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-muted-foreground" style={{ fontSize: "0.8rem" }}>Sort:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-secondary border border-border outline-none cursor-pointer"
              style={{ fontSize: "0.8rem", color: "var(--foreground)" }}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
              <span style={{ fontSize: "2rem" }}>🔍</span>
            </div>
            <p style={{ fontWeight: 600, fontSize: "1.1rem" }}>No products found</p>
            <p className="text-muted-foreground mt-1" style={{ fontSize: "0.875rem" }}>Try adjusting your search or browse our categories</p>
            <button
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="mt-4 px-5 py-2 rounded-full text-white"
              style={{ background: "var(--primary)", fontSize: "0.875rem" }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
            ))}
          </div>
        )}
      </section>

      {/* Features strip */}
      <section className="border-t border-b border-border my-8" style={{ background: "var(--card)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "var(--secondary)" }}>
                  <Icon size={20} style={{ color: "var(--primary)" }} />
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: "0.875rem" }}>{title}</p>
                  <p className="text-muted-foreground mt-0.5" style={{ fontSize: "0.75rem" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-3xl overflow-hidden relative" style={{ background: "var(--foreground)", padding: "3rem 2rem", textAlign: "center" }}>
          <p className="text-white/50 mb-3" style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
            Newsletter
          </p>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(1.5rem, 4vw, 2.25rem)", fontWeight: 400, color: "white", lineHeight: 1.2 }}>
            Join 12,000+ savvy shoppers
          </h2>
          <p className="text-white/60 mt-3 mx-auto" style={{ fontSize: "0.9rem", maxWidth: "400px" }}>
            Get exclusive deals, new arrivals, and style inspiration delivered weekly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email..."
              className="flex-1 px-5 py-3 rounded-full outline-none border-none"
              style={{ fontSize: "0.875rem", background: "rgba(255,255,255,0.12)", color: "white", caretColor: "white" }}
            />
            <button
              className="px-6 py-3 rounded-full text-foreground font-semibold hover:opacity-90 transition-all shrink-0"
              style={{ background: "white", fontSize: "0.875rem" }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border" style={{ background: "var(--card)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "var(--primary)" }}>
                  <span className="text-white" style={{ fontSize: "0.8rem", fontWeight: 700, fontFamily: "'DM Serif Display', serif" }}>M</span>
                </div>
                <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.2rem" }}>Fashion Cart</span>
              </div>
              <p className="text-muted-foreground" style={{ fontSize: "0.825rem", lineHeight: 1.7 }}>
                Premium products, curated for modern living. Quality you can trust, style you'll love.
              </p>
            </div>
            {[
              { title: "Shop", links: ["All Products", "New Arrivals", "Sale", "Best Sellers"] },
              { title: "Company", links: ["About Us", "Careers", "Press", "Sustainability"] },
              { title: "Help", links: ["FAQ", "Shipping Info", "Returns", "Contact Us"] },
            ].map((col) => (
              <div key={col.title}>
                <p style={{ fontWeight: 600, fontSize: "0.8rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>{col.title}</p>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" style={{ fontSize: "0.875rem" }}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>
              © 2026 fashion. All rights reserved.
            </p>
            <div className="flex gap-4">
              {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((item) => (
                <a key={item} href="#" className="text-muted-foreground hover:text-foreground transition-colors" style={{ fontSize: "0.75rem" }}>
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
