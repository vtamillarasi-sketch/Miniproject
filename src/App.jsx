import { useState, useEffect } from "react";
import { S } from "./styles/styles";
import { getCart, getWishlist } from "./data/helpers";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem("sk_user")); } catch { return null; }
  });
  const [cart, setCart] = useState(getCart);
  const [wishlist, setWishlist] = useState(getWishlist);
  const [selectedCat, setSelectedCat] = useState("All");

  useEffect(() => {
    if (user) sessionStorage.setItem("sk_user", JSON.stringify(user));
    else sessionStorage.removeItem("sk_user");
  }, [user]);

  if (page === "login") return <Login setPage={setPage} setUser={setUser} />;
  if (page === "signup") return <Signup setPage={setPage} setUser={setUser} />;

  return (
    <div style={S.app}>
      <Navbar
        setPage={setPage}
        user={user}
        setUser={setUser}
        cartCount={cart.reduce((s, c) => s + c.qty, 0)}
        wishCount={wishlist.length}
      />

      {page === "home" && (
        <Home setPage={setPage} user={user} setSelectedCat={setSelectedCat} />
      )}

      {page === "shop" && (
        <Shop
          user={user}
          setPage={setPage}
          cart={cart}
          setCart={setCart}
          wishlist={wishlist}
          setWishlist={setWishlist}
        />
      )}

      {page === "cart" && (
        <Cart cart={cart} setCart={setCart} setPage={setPage} />
      )}

      {page === "wishlist" && (
        <Wishlist
          wishlist={wishlist}
          setWishlist={setWishlist}
          cart={cart}
          setCart={setCart}
          setPage={setPage}
          user={user}
        />
      )}
    </div>
  );
}