import { useState } from "react";
import { S } from "../styles/styles";
import { PRODUCTS } from "../data/products";
import { saveCart, saveWishlist } from "../data/helpers";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

export default function Shop({ user, setPage, cart, setCart, wishlist, setWishlist }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  const filtered = PRODUCTS.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.desc.toLowerCase().includes(search.toLowerCase()))
  );

  const addCart = (product) => {
    if (!user) { setPage("login"); return; }
    const existing = cart.find((c) => c.id === product.id);
    const updated = existing
      ? cart.map((c) => c.id === product.id ? { ...c, qty: c.qty + 1 } : c)
      : [...cart, { ...product, qty: 1 }];
    setCart(updated);
    saveCart(updated);
    setToast(`${product.name} added to cart!`);
    setTimeout(() => setToast(""), 2500);
  };

  const toggleWish = (product) => {
    if (!user) { setPage("login"); return; }
    const isIn = wishlist.find((w) => w.id === product.id);
    const updated = isIn
      ? wishlist.filter((w) => w.id !== product.id)
      : [...wishlist, product];
    setWishlist(updated);
    saveWishlist(updated);
  };

  return (
    <div>
      {toast && (
        <div style={{ position: "fixed", bottom: 24, right: 24, background: "#4f46e5", color: "#fff", borderRadius: 10, padding: "12px 20px", fontWeight: 600, zIndex: 999, boxShadow: "0 4px 20px #0003" }}>
          ✓ {toast}
        </div>
      )}

      <div style={{ ...S.section, paddingBottom: 0 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 20 }}>All Products</h2>
        <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
          <input
            style={{ ...S.aiInput, maxWidth: 280 }}
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div style={S.filterBar}>
          {["All", "Electronics", "Fashion", "Sports", "Home"].map((cat) => (
            <button key={cat} style={S.filterBtn(category === cat)} onClick={() => setCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ ...S.section, paddingTop: 16 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#94a3b8" }}>
            <div style={{ fontSize: 48 }}>🔍</div>
            <p>No products found.</p>
          </div>
        ) : (
          <div style={S.prodGrid}>
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAddCart={addCart}
                onWishlist={toggleWish}
                isWished={!!wishlist.find((w) => w.id === p.id)}
              />
            ))}
          </div>
        )}
      </div>

      <Footer setPage={setPage} />
    </div>
  );
}