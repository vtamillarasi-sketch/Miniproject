import { useState } from "react";
import { S } from "../styles/styles";

export default function ProductCard({ product, onAddCart, onWishlist, isWished }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      style={{
        ...S.prodCard,
        prodCard: { background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 2px 12px #0001", transition: "transform .2s, box-shadow .2s", cursor: "pointer" },
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={S.prodEmoji}>{product.image}</div>
      <div style={S.prodName}>{product.name}</div>
      <div style={S.prodDesc}>{product.desc}</div>
      <div style={S.prodFooter}>
        <div style={S.prodPrice}>₹{product.price.toLocaleString()}</div>
        <div style={S.prodRating}>★ {product.rating}</div>
      </div>
      <div style={S.prodActions}>
        <button style={S.btnCart} onClick={() => onAddCart(product)}>
          Add to Cart
        </button>
        <button
          style={{
            ...S.btnWish,
            background: isWished ? "#ef4444" : "#fef2f2",
            color: isWished ? "#fff" : "#ef4444",
          }}
          onClick={() => onWishlist(product)}
        >
          {isWished ? "♥" : "♡"}
        </button>
      </div>
    </div>
  );
}