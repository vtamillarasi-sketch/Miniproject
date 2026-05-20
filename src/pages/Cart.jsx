import { S } from "../styles/styles";
import { saveCart } from "../data/helpers";
import Footer from "../components/Footer";

export default function Cart({ cart, setCart, setPage }) {
  const updateQty = (id, delta) => {
    const updated = cart.map((c) =>
      c.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c
    );
    setCart(updated);
    saveCart(updated);
  };

  const remove = (id) => {
    const updated = cart.filter((c) => c.id !== id);
    setCart(updated);
    saveCart(updated);
  };

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);

  return (
    <div>
      <div style={S.cartPage}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24 }}>🛒 Your Cart</h2>

        {cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#94a3b8" }}>
            <div style={{ fontSize: 64 }}>🛒</div>
            <p style={{ fontSize: 18, marginTop: 16 }}>Your cart is empty</p>
            <button style={{ ...S.btnPrimary, margin: "20px auto 0", color: "#4f46e5" }} onClick={() => setPage("shop")}>
              Start Shopping →
            </button>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} style={S.cartItem}>
                <div style={S.cartEmoji}>{item.image}</div>
                <div style={S.cartInfo}>
                  <div style={S.cartName}>{item.name}</div>
                  <div style={S.cartPrice}>₹{item.price.toLocaleString()}</div>
                  <div style={S.qtyBtns}>
                    <button style={S.qtyBtn} onClick={() => updateQty(item.id, -1)}>−</button>
                    <span style={{ fontWeight: 700 }}>{item.qty}</span>
                    <button style={S.qtyBtn} onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                </div>
                <div>
                  <div style={{ fontWeight: 800, color: "#4f46e5", marginBottom: 8 }}>
                    ₹{(item.price * item.qty).toLocaleString()}
                  </div>
                  <button style={S.removeBtn} onClick={() => remove(item.id)}>Remove</button>
                </div>
              </div>
            ))}

            <div style={S.cartSummary}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <span style={{ fontSize: 18, fontWeight: 700 }}>
                  Total ({cart.reduce((s, c) => s + c.qty, 0)} items)
                </span>
                <span style={{ fontSize: 24, fontWeight: 900, color: "#4f46e5" }}>
                  ₹{total.toLocaleString()}
                </span>
              </div>
              <button
                style={{ ...S.submitBtn, borderRadius: 10 }}
                onClick={() => alert("Order placed successfully! 🎉")}
              >
                Place Order →
              </button>
            </div>
          </>
        )}
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}