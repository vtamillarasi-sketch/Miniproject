import { S } from "../styles/styles";
import { saveWishlist, saveCart, getCart } from "../data/helpers";
import Footer from "../components/Footer";

export default function Wishlist({ wishlist, setWishlist, cart, setCart, setPage, user }) {
  const removeWish = (id) => {
    const updated = wishlist.filter((w) => w.id !== id);
    setWishlist(updated);
    saveWishlist(updated);
  };

  const addToCart = (product) => {
    if (!user) { setPage("login"); return; }
    const existing = cart.find((c) => c.id === product.id);
    const updated = existing
      ? cart.map((c) => c.id === product.id ? { ...c, qty: c.qty + 1 } : c)
      : [...cart, { ...product, qty: 1 }];
    setCart(updated);
    saveCart(updated);
  };

  return (
    <div>
      <div style={S.cartPage}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24 }}>♥ My Wishlist</h2>

        {wishlist.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#94a3b8" }}>
            <div style={{ fontSize: 64 }}>♡</div>
            <p style={{ fontSize: 18, marginTop: 16 }}>Your wishlist is empty</p>
            <button
              style={{ ...S.btnPrimary, margin: "20px auto 0", color: "#4f46e5" }}
              onClick={() => setPage("shop")}
            >
              Start Shopping →
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)))", gap: 20 }}>
            {wishlist.map((item) => (
              <div key={item.id} style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 2px 12px #0001" }}>
                <div style={{ fontSize: 56, textAlign: "center", marginBottom: 12 }}>{item.image}</div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4, color: "#0f172a" }}>{item.name}</div>
                <div style={{ fontSize: 13, color: "#64748b", marginBottom: 12 }}>{item.desc}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span style={{ fontWeight: 800, fontSize: 18, color: "#4f46e5" }}>₹{item.price.toLocaleString()}</span>
                  <span style={{ fontSize: 13, color: "#f59e0b", fontWeight: 600 }}>★ {item.rating}</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    style={{ flex: 1, background: "#4f46e5", color: "#fff", border: "none", borderRadius: 8, padding: "9px 0", fontWeight: 700, fontSize: 13, cursor: "pointer" }}
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>
                  <button
                    style={{ background: "#fef2f2", color: "#ef4444", border: "none", borderRadius: 8, padding: "9px 12px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}
                    onClick={() => removeWish(item.id)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}