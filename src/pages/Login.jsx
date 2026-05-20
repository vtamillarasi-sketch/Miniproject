import { useState } from "react";
import { S } from "../styles/styles";
import { getUsers } from "../data/helpers";

export default function Login({ setPage, setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = () => {
    setError("");
    if (!form.email || !form.password) return setError("Please fill all fields.");
    const user = getUsers().find(
      (u) => u.email === form.email && u.password === form.password
    );
    if (!user) return setError("Invalid email or password.");
    setUser(user);
    setPage("home");
  };

  return (
    <div style={S.authPage}>
      <div style={S.authCard}>
        <div style={S.authBrand}>
          <span style={{ fontSize: 40 }}>✦</span>
          <div style={{ fontWeight: 800, fontSize: 22, color: "#4f46e5" }}>SmartKart</div>
        </div>
        <h2 style={S.authTitle}>Welcome Back</h2>
        <p style={{ ...S.authSub, marginBottom: 24 }}>Sign in to your account to continue</p>

        {error && <div style={S.errorMsg}>{error}</div>}

        <div style={S.formGroup}>
          <label style={S.label}>Email</label>
          <input style={S.input} name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} />
        </div>
        <div style={S.formGroup}>
          <label style={S.label}>Password</label>
          <input style={S.input} name="password" type="password" placeholder="••••••••" value={form.password} onChange={handle} />
        </div>

        <button style={S.submitBtn} onClick={submit}>Sign In →</button>

        <div style={S.authSwitch}>
          Don't have an account?{" "}
          <span style={S.authLink} onClick={() => setPage("signup")}>Create one</span>
        </div>
      </div>
    </div>
  );
}