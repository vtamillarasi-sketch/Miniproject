import { S } from "../styles/styles";

export default function Footer({ setPage }) {
  return (
    <footer style={S.footer}>
      <div style={S.footerGrid}>
        <div>
          <div style={S.footerBrand}>✦ SmartKart</div>
          <p style={{ fontSize: 13, lineHeight: 1.7 }}>
            Your AI-powered shopping assistant for smarter purchasing decisions.
          </p>
        </div>
        <div>
          <div style={S.footerHead}>Shop</div>
          {["Electronics", "Fashion", "Sports", "Home"].map((c) => (
            <span key={c} style={S.footerLink} onClick={() => setPage("shop")}>{c}</span>
          ))}
        </div>
        <div>
          <div style={S.footerHead}>Customer Service</div>
          {["Contact Us", "Shipping Info", "Returns", "FAQ"].map((l) => (
            <span key={l} style={S.footerLink}>{l}</span>
          ))}
        </div>
        <div>
          <div style={S.footerHead}>Connect</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            {["📘", "🐦", "📸", "✉️"].map((i) => (
              <span key={i} style={{ fontSize: 20, cursor: "pointer" }}>{i}</span>
            ))}
          </div>
          <p style={{ fontSize: 12, lineHeight: 1.6 }}>
            Subscribe to our newsletter for exclusive updates.
          </p>
        </div>
      </div>
      <div style={S.footerBottom}>© 2026 SmartKart. All rights reserved.</div>
    </footer>
  );
}