export const S = {
  app: { fontFamily: "'Nunito', 'Segoe UI', sans-serif", minHeight: "100vh", background: "#f8fafc", color: "#1e293b" },

  // Navbar
  nav: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 32px", height: 64, background: "#fff", boxShadow: "0 1px 12px #0001", position: "sticky", top: 0, zIndex: 100 },
  navBrand: { display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 22, color: "#4f46e5", cursor: "pointer" },
  navSearch: { flex: 1, maxWidth: 480, margin: "0 32px", position: "relative" },
  searchInput: { width: "100%", padding: "10px 16px 10px 42px", borderRadius: 24, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", background: "#f8fafc", boxSizing: "border-box" },
  searchIcon: { position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", fontSize: 16 },
  navRight: { display: "flex", alignItems: "center", gap: 16 },
  navBtn: { background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, color: "#475569", padding: "8px 12px", borderRadius: 8 },
  navBtnPrimary: { background: "#4f46e5", color: "#fff", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, padding: "8px 18px", borderRadius: 8 },
  cartBadge: { position: "relative", cursor: "pointer", fontSize: 22 },
  badge: { position: "absolute", top: -6, right: -6, background: "#ef4444", color: "#fff", borderRadius: "50%", width: 18, height: 18, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" },

  // Hero
  hero: { background: "linear-gradient(135deg, #4338ca 0%, #7c3aed 50%, #db2777 100%)", minHeight: 480, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "60px 24px", position: "relative", overflow: "hidden" },
  heroBadge: { background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 20, padding: "6px 16px", fontSize: 13, color: "#fff", marginBottom: 24, display: "inline-flex", alignItems: "center", gap: 6 },
  heroTitle: { fontSize: "clamp(32px,5vw,64px)", fontWeight: 900, color: "#fff", margin: "0 0 16px", lineHeight: 1.1 },
  heroSub: { fontSize: 16, color: "rgba(255,255,255,0.85)", maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.7 },
  heroBtns: { display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" },
  btnPrimary: { background: "#fff", color: "#4f46e5", border: "none", borderRadius: 8, padding: "13px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 },
  btnOutline: { background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.6)", borderRadius: 8, padding: "13px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer" },

  // Section
  section: { padding: "60px 32px", maxWidth: 1200, margin: "0 auto" },
  sectionTitle: { fontSize: 28, fontWeight: 800, textAlign: "center", marginBottom: 36, color: "#0f172a" },

  // Categories
  catGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 20 },
  catCard: { borderRadius: 16, padding: "40px 24px", textAlign: "center", cursor: "pointer", border: "2px solid transparent", transition: "all .2s", fontWeight: 700, fontSize: 18 },
  catIcon: { fontSize: 40, marginBottom: 12 },

  // Products
  prodGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 20 },
  prodCard: { background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 2px 12px #0001", transition: "transform .2s, box-shadow .2s", cursor: "pointer" },
  prodEmoji: { fontSize: 56, textAlign: "center", marginBottom: 12 },
  prodName: { fontWeight: 700, fontSize: 16, marginBottom: 4, color: "#0f172a" },
  prodDesc: { fontSize: 13, color: "#64748b", marginBottom: 12 },
  prodFooter: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  prodPrice: { fontWeight: 800, fontSize: 18, color: "#4f46e5" },
  prodRating: { fontSize: 13, color: "#f59e0b", fontWeight: 600 },
  prodActions: { display: "flex", gap: 8, marginTop: 12 },
  btnCart: { flex: 1, background: "#4f46e5", color: "#fff", border: "none", borderRadius: 8, padding: "9px 0", fontWeight: 700, fontSize: 13, cursor: "pointer" },
  btnWish: { background: "#fef2f2", color: "#ef4444", border: "none", borderRadius: 8, padding: "9px 12px", fontWeight: 700, fontSize: 14, cursor: "pointer" },

  // CTA
  cta: { background: "linear-gradient(135deg, #1e40af 0%, #3730a3 100%)", padding: "60px 24px", textAlign: "center", color: "#fff" },
  ctaTitle: { fontSize: 32, fontWeight: 900, marginBottom: 12 },
  ctaSub: { fontSize: 16, opacity: 0.85, marginBottom: 32 },

  // Footer
  footer: { background: "#0f172a", color: "#94a3b8", padding: "48px 32px 24px" },
  footerGrid: { display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 32, maxWidth: 1200, margin: "0 auto 32px" },
  footerBrand: { fontWeight: 800, fontSize: 20, color: "#fff", marginBottom: 8 },
  footerHead: { fontWeight: 700, color: "#e2e8f0", marginBottom: 12, fontSize: 14 },
  footerLink: { display: "block", color: "#94a3b8", fontSize: 13, marginBottom: 8, cursor: "pointer" },
  footerBottom: { textAlign: "center", borderTop: "1px solid #1e293b", paddingTop: 20, fontSize: 13 },

  // Auth
  authPage: { minHeight: "100vh", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 },
  authCard: { background: "#fff", borderRadius: 20, padding: "40px 36px", width: "100%", maxWidth: 420, boxShadow: "0 8px 40px #0002" },
  authBrand: { textAlign: "center", marginBottom: 28 },
  authTitle: { fontSize: 22, fontWeight: 800, marginBottom: 4, color: "#0f172a" },
  authSub: { fontSize: 14, color: "#64748b" },
  formGroup: { marginBottom: 18 },
  label: { display: "block", fontSize: 14, fontWeight: 600, marginBottom: 6, color: "#374151" },
  input: { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", boxSizing: "border-box", transition: "border .2s" },
  submitBtn: { width: "100%", background: "#0f172a", color: "#fff", border: "none", borderRadius: 10, padding: "13px 0", fontWeight: 700, fontSize: 15, cursor: "pointer", marginTop: 8 },
  authSwitch: { textAlign: "center", marginTop: 20, fontSize: 14, color: "#64748b" },
  authLink: { color: "#4f46e5", fontWeight: 700, cursor: "pointer", textDecoration: "none" },
  errorMsg: { background: "#fef2f2", color: "#ef4444", borderRadius: 8, padding: "10px 14px", fontSize: 13, marginBottom: 16 },
  successMsg: { background: "#f0fdf4", color: "#16a34a", borderRadius: 8, padding: "10px 14px", fontSize: 13, marginBottom: 16 },

  // Cart
  cartPage: { maxWidth: 900, margin: "0 auto", padding: "40px 24px" },
  cartItem: { background: "#fff", borderRadius: 14, padding: 20, marginBottom: 16, display: "flex", alignItems: "center", gap: 16, boxShadow: "0 2px 8px #0001" },
  cartEmoji: { fontSize: 44 },
  cartInfo: { flex: 1 },
  cartName: { fontWeight: 700, fontSize: 16 },
  cartPrice: { color: "#4f46e5", fontWeight: 700 },
  qtyBtns: { display: "flex", alignItems: "center", gap: 12, marginTop: 8 },
  qtyBtn: { background: "#e2e8f0", border: "none", borderRadius: 6, width: 28, height: 28, cursor: "pointer", fontWeight: 700, fontSize: 16 },
  removeBtn: { background: "#fef2f2", color: "#ef4444", border: "none", borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontWeight: 600, fontSize: 13 },
  cartSummary: { background: "#fff", borderRadius: 14, padding: 24, boxShadow: "0 2px 8px #0001" },

  // AI Search
  aiSection: { background: "linear-gradient(135deg,#f0f9ff,#e0e7ff)", borderRadius: 20, padding: "40px 32px", margin: "0 32px 48px", maxWidth: 1136, marginLeft: "auto", marginRight: "auto" },
  aiTitle: { fontSize: 22, fontWeight: 800, marginBottom: 8, color: "#1e293b" },
  aiSub: { fontSize: 14, color: "#64748b", marginBottom: 20 },
  aiInputRow: { display: "flex", gap: 12 },
  aiInput: { flex: 1, padding: "13px 18px", borderRadius: 10, border: "1.5px solid #c7d2fe", fontSize: 14, outline: "none", background: "#fff" },
  aiBtn: { background: "#4f46e5", color: "#fff", border: "none", borderRadius: 10, padding: "13px 24px", fontWeight: 700, fontSize: 14, cursor: "pointer" },
  aiResult: { marginTop: 20, background: "#fff", borderRadius: 12, padding: 20, borderLeft: "4px solid #4f46e5" },

  // Filter
  filterBar: { display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" },
  filterBtn: (active) => ({ background: active ? "#4f46e5" : "#fff", color: active ? "#fff" : "#475569", border: "1.5px solid " + (active ? "#4f46e5" : "#e2e8f0"), borderRadius: 20, padding: "7px 18px", fontWeight: 600, fontSize: 13, cursor: "pointer" }),
};