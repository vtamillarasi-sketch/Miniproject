import { S } from "../styles/styles";
import { CATEGORIES } from "../data/products";

export default function CategorySection({ setPage, setSelectedCat }) {
  return (
    <div style={S.section}>
      <h2 style={S.sectionTitle}>
        Shop by <span style={{ color: "#4f46e5" }}>Category</span>
      </h2>
      <div style={S.catGrid}>
        {CATEGORIES.map((c) => (
          <div
            key={c.name}
            style={{ ...S.catCard, background: c.color, border: `2px solid ${c.border}` }}
            onClick={() => { setSelectedCat(c.name); setPage("shop"); }}
          >
            <div style={S.catIcon}>{c.icon}</div>
            <div>{c.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}