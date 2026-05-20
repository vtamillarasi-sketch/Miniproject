import { useState } from "react";
import { S } from "../styles/styles";

export default function Navbar({ setPage, user, setUser, cartCount, wishCount }) {
  const [search, setSearch] = useState("");

  return (
    <nav style={S.nav}>
      <div style={S.navBrand} onClick={() => setPage("home")}>
        <span style={{ fontSize: 28 }}>✦</span> SmartKart
      </div>
      <div style={S.navSearch}>
        <span style={S.searchIcon}>🔍</span>
        <input
          style={S.searchInput}
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") setPage("shop"); }}
        />
      </div>
      <div style={S.navRight}>
        <button style={S.navBtn} onClick={() => setPage("shop")}>Shop</button>
        {user ? (
          <>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#4f46e5" }}>
              Hi, {user.name.split(" ")[0]}!
            </span>
            <button style={S.navBtn} onClick={() => { setUser(null); setPage("home"); }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <button style={S.navBtn} onClick={() => setPage("login")}>Sign In</button>
            <button style={S.navBtnPrimary} onClick={() => setPage("signup")}>Sign Up</button>
          </>
        )}
        <div style={S.cartBadge} onClick={() => setPage("wishlist")}>
          <span style={{ fontSize: 22 }}>♥</span>
          {wishCount > 0 && <span style={S.badge}>{wishCount}</span>}
        </div>
        <div style={S.cartBadge} onClick={() => setPage("cart")}>
          🛒
          {cartCount > 0 && <span style={S.badge}>{cartCount}</span>}
        </div>
      </div>
    </nav>
  );
}