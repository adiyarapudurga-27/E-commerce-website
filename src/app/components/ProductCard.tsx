import { useState } from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";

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

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [wished, setWished] = useState(false);
  const [adding, setAdding] = useState(false);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    setAdding(true);
    onAddToCart(product);
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "4/3", background: "var(--secondary)" }}>
        <img
          src={`${product.image}&w=500&h=375&fit=crop&auto=format`}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-full text-white" style={{ 
  background: "#43b5b1",   // green
  fontSize: "0.65rem",
  fontWeight: 700,
  letterSpacing: "0.06em"
}}>
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="px-2.5 py-1 rounded-full text-white" style={{ background: "#86993b", fontSize: "0.65rem", fontWeight: 700 }}>
              -{discount}%
            </span>
          )}
        </div>
        {/* Wishlist */}
        <button
          onClick={() => setWished(!wished)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
          style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}
        >
          <Heart
            size={14}
            fill={wished ? "var(--primary)" : "none"}
            stroke={wished ? "var(--primary)" : "currentColor"}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div>
          <p className="text-muted-foreground" style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {product.brand}
          </p>
          <p style={{ fontWeight: 500, fontSize: "0.9rem", lineHeight: 1.4 }} className="mt-0.5 line-clamp-2">
            {product.name}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={11}
                fill={star <= Math.round(product.rating) ? "#f59e0b" : "none"}
                stroke={star <= Math.round(product.rating) ? "#f59e0b" : "#d1d5db"}
              />
            ))}
          </div>
          <span className="text-muted-foreground" style={{ fontSize: "0.7rem" }}>({product.reviews})</span>
        </div>

        {/* Price + Cart */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex items-baseline gap-1.5">
            <span style={{ fontWeight: 700, fontSize: "1rem", color: "var(--foreground)" }}>
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-muted-foreground line-through" style={{ fontSize: "0.8rem" }}>
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all"
            style={{
background: adding ? "#6693F5" : "#6693F5",              color: "white",
              fontSize: "0.75rem",
              fontWeight: 600,
              transform: adding ? "scale(0.95)" : "scale(1)",
            }}
          >
            <ShoppingCart size={12} />
            {adding ? "Added!" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
