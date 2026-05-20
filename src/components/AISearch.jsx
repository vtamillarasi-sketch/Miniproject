import { useState } from "react";
import { S } from "../styles/styles";
import { PRODUCTS } from "../data/products";

export default function AISearch({ user, setPage }) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAISearch = async () => {
    if (!user) { setPage("login"); return; }
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": import.meta.env.VITE_API_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are a smart shopping assistant for SmartKart. The user searched: "${query}". 
Available products: ${JSON.stringify(PRODUCTS.map(p => ({ name: p.name, price: p.price, category: p.category, rating: p.rating })))}.
Recommend the best matching products and explain why in 2-3 sentences. Be concise and helpful.`,
          }],
        }),
      });
      const data = await res.json();
      setResult(data.content?.[0]?.text || "No results found.");
    } catch {
      setResult("AI assistant is unavailable right now. Try browsing by category!");
    }
    setLoading(false);
  };

  return (
    <div style={S.aiSection}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
        <span style={{ fontSize: 36 }}>🤖</span>
        <div style={{ flex: 1 }}>
          <div style={S.aiTitle}>AI-Powered Search</div>
          <div style={S.aiSub}>
            Try: "budget laptop under ₹40,000 with best battery" or "running shoes for beginners"
          </div>
          <div style={S.aiInputRow}>
            <input
              style={S.aiInput}
              placeholder="Ask our AI shopping assistant..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleAISearch(); }}
            />
            <button style={S.aiBtn} onClick={handleAISearch} disabled={loading}>
              {loading ? "..." : "Ask AI ✦"}
            </button>
          </div>
          {result && (
            <div style={S.aiResult}>
              <strong style={{ color: "#4f46e5", fontSize: 13 }}>AI Recommendation</strong>
              <p style={{ margin: "8px 0 0", fontSize: 14, color: "#374151", lineHeight: 1.6 }}>
                {result}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}