import { X, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
}

export function CartDrawer({ isOpen, onClose, items, onUpdateQuantity, onRemove }: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 75 ? 0 : 9.99;
  const total = subtotal + shipping;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50"
          style={{ background: "rgba(0,0,0,0.4)" }}
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 h-full z-50 flex flex-col bg-card"
        style={{
          width: "min(420px, 100vw)",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: "-4px 0 24px rgba(0,0,0,0.12)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} />
            <span style={{ fontWeight: 600, fontSize: "1rem" }}>Your Cart</span>
            {items.length > 0 && (
              <span className="px-2 py-0.5 rounded-full text-white" style={{ background: "var(--primary)", fontSize: "0.7rem", fontWeight: 700 }}>
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-1 hover:bg-secondary rounded-full transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
                <ShoppingBag size={32} className="text-muted-foreground" />
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: "1rem" }}>Your cart is empty</p>
                <p className="text-muted-foreground mt-1" style={{ fontSize: "0.875rem" }}>Add items to get started</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 p-3 rounded-xl bg-secondary">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover shrink-0 bg-muted"
                  />
                  <div className="flex-1 min-w-0">
                    <p style={{ fontWeight: 500, fontSize: "0.875rem" }} className="truncate">{item.name}</p>
                    <p style={{ color: "var(--primary)", fontWeight: 600, fontSize: "0.875rem" }} className="mt-0.5">
                      ${item.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => item.quantity === 1 ? onRemove(item.id) : onUpdateQuantity(item.id, -1)}
                        className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                      >
                        <Minus size={10} />
                      </button>
                      <span style={{ fontSize: "0.875rem", fontWeight: 600, minWidth: "1rem", textAlign: "center" }}>{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>
                  <button onClick={() => onRemove(item.id)} className="p-1 hover:text-destructive transition-colors self-start">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-border">
            <div className="flex flex-col gap-2 mb-4">
              <div className="flex justify-between text-muted-foreground" style={{ fontSize: "0.875rem" }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground" style={{ fontSize: "0.875rem" }}>
                <span>Shipping</span>
                <span>{shipping === 0 ? <span style={{ color: "#16a34a" }}>Free</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              {shipping > 0 && (
                <p style={{ fontSize: "0.75rem", color: "var(--primary)" }}>
                  Add ${(75 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
              <div className="border-t border-border pt-2 flex justify-between" style={{ fontWeight: 600 }}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-white transition-opacity hover:opacity-90"
              style={{ background: "var(--primary)", fontWeight: 600, fontSize: "0.9rem" }}
            >
              Checkout <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
