export const getUsers = () => JSON.parse(localStorage.getItem("sk_users") || "[]");
export const saveUsers = (u) => localStorage.setItem("sk_users", JSON.stringify(u));
export const getCart = () => JSON.parse(localStorage.getItem("sk_cart") || "[]");
export const saveCart = (c) => localStorage.setItem("sk_cart", JSON.stringify(c));
export const getWishlist = () => JSON.parse(localStorage.getItem("sk_wish") || "[]");
export const saveWishlist = (w) => localStorage.setItem("sk_wish", JSON.stringify(w));