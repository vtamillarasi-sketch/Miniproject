import { S } from "../styles/styles";
import CategorySection from "../components/CategorySection";
import AISearch from "../components/AISearch";
import Footer from "../components/Footer";

function HeroSection({ setPage, user }) {
  return (
    <div style={S.hero}>
      <div style={S.heroBadge}>✦ AI-Powered Shopping Experience</div>
      <h1 style={S.heroTitle}>Shop Smarter with AI<br />Assistance</h1>
      <p style={S.heroSub}>
        Get personalized recommendations, compare products instantly, and make confident
        purchasing decisions with our AI shopping assistant.
      </p>
      <div style={S.heroBtns}>
        <button style={S.btnPrimary} onClick={() => setPage("shop")}>Start Shopping →</button>
        <button style={S.btnOutline} onClick={() => setPage(user ? "shop" : "signup")}>Learn More</button>
      </div>
    </div>
  );
}

function CTASection({ setPage, user }) {
  return (
    <div style={S.cta}>
      <h2 style={S.ctaTitle}>Ready to Experience Smart Shopping?</h2>
      <p style={S.ctaSub}>Join thousands of satisfied customers who shop smarter with AI assistance.</p>
      <button
        style={{ ...S.btnPrimary, margin: "0 auto" }}
        onClick={() => setPage(user ? "shop" : "signup")}
      >
        Get Started Free →
      </button>
    </div>
  );
}

export default function Home({ setPage, user, setSelectedCat }) {
  return (
    <>
      <HeroSection setPage={setPage} user={user} />
      <CategorySection setPage={setPage} setSelectedCat={setSelectedCat} />
      <AISearch user={user} setPage={setPage} />
      <CTASection setPage={setPage} user={user} />
      <Footer setPage={setPage} />
    </>
  );
}