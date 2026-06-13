import { useState } from "react";
import { Search, ShoppingCart, Heart, Menu, X, ChevronDown } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface HeaderProps {
  cartItems: CartItem[];
  onCartOpen: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

const categories = ["All", "Fashion", "Electronics", "Footwear", "Home & Living"];

export function Header({ cartItems, onCartOpen, searchQuery, onSearchChange, activeCategory, onCategoryChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      {/* Top bar */}
      <div className="bg-foreground text-primary-foreground text-center py-2" style={{ fontSize: "0.75rem", letterSpacing: "0.08em" }}>
        FREE SHIPPING ON ORDERS OVER $75 · USE CODE: <span style={{ color: "#f4b8b4", fontWeight: 600 }}>WELCOME15</span> FOR 15% OFF
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "var(--primary)" }}>
              <span className="text-white" style={{ fontSize: "0.85rem", fontWeight: 700, fontFamily: "'DM Serif Display', serif" }}>F</span>
            </div>
            <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.35rem", letterSpacing: "-0.01em", color: "var(--foreground)" }}>
              Fashion Cart
            </span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-xl hidden sm:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <input
                type="text"
                placeholder="Search products, brands, categories..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full bg-secondary border border-border outline-none focus:border-primary transition-colors"
                style={{ fontSize: "0.875rem" }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors" style={{ fontSize: "0.875rem" }}>
              <Heart size={18} />
            </button>
            <button
              onClick={onCartOpen}
              className="relative flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-secondary transition-colors"
              style={{ fontSize: "0.875rem", fontWeight: 500 }}
            >
              <ShoppingCart size={18} />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white flex items-center justify-center" style={{ background: "var(--primary)", fontSize: "0.65rem", fontWeight: 700 }}>
                  {totalItems}
                </span>
              )}
            </button>
            <button className="sm:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {menuOpen && (
          <div className="sm:hidden pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full bg-secondary border border-border outline-none"
                style={{ fontSize: "0.875rem" }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Category nav */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1 overflow-x-auto scrollbar-none py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className="shrink-0 px-4 py-2 rounded-full transition-all"
                style={{
                  fontSize: "0.8rem",
                  fontWeight: activeCategory === cat ? 600 : 400,
                  background: activeCategory === cat ? "var(--primary)" : "transparent",
                  color: activeCategory === cat ? "white" : "var(--muted-foreground)",
                  letterSpacing: "0.03em",
                }}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
