import { useState } from "react";
import { S } from "../styles/styles";
import { getUsers, saveUsers } from "../data/helpers";

export default function Signup({ setPage, setUser }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", agree: false });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handle = (e) =>
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));

  const submit = () => {
    setError("");
    if (!form.name || !form.email || !form.password || !form.confirm)
      return setError("All fields are required.");
    if (form.password.length < 6)
      return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirm)
      return setError("Passwords do not match.");
    if (!form.agree)
      return setError("Please agree to Terms of Service.");

    const users = getUsers();
    if (users.find((u) => u.email === form.email))
      return setError("Email already registered.");

    const user = { name: form.name, email: form.email, password: form.password };
    saveUsers([...users, user]);
    setUser(user);
    setSuccess("Account created! Redirecting...");
    setTimeout(() => setPage("home"), 1200);
  };

  return (
    <div style={S.authPage}>
      <div style={S.authCard}>
        <div style={S.authBrand}>
          <span style={{ fontSize: 40 }}>✦</span>
          <div style={{ fontWeight: 800, fontSize: 22, color: "#4f46e5" }}>SmartKart</div>
        </div>
        <h2 style={S.authTitle}>Create Account</h2>
        <p style={{ ...S.authSub, marginBottom: 24 }}>Sign up to start your smart shopping journey</p>

        {error && <div style={S.errorMsg}>{error}</div>}
        {success && <div style={S.successMsg}>{success}</div>}

        <div style={S.formGroup}>
          <label style={S.label}>Full Name</label>
          <input style={S.input} name="name" placeholder="John Doe" value={form.name} onChange={handle} />
        </div>
        <div style={S.formGroup}>
          <label style={S.label}>Email</label>
          <input style={S.input} name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} />
        </div>
        <div style={S.formGroup}>
          <label style={S.label}>Password</label>
          <input style={S.input} name="password" type="password" placeholder="••••••••" value={form.password} onChange={handle} />
        </div>
        <div style={S.formGroup}>
          <label style={S.label}>Confirm Password</label>
          <input style={S.input} name="confirm" type="password" placeholder="••••••••" value={form.confirm} onChange={handle} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <input type="checkbox" name="agree" checked={form.agree} onChange={handle} id="agree" />
          <label htmlFor="agree" style={{ fontSize: 14, color: "#374151" }}>
            I agree to the{" "}
            <span style={{ color: "#4f46e5", cursor: "pointer" }}>Terms of Service</span> and{" "}
            <span style={{ color: "#4f46e5", cursor: "pointer" }}>Privacy Policy</span>
          </label>
        </div>

        <button style={S.submitBtn} onClick={submit}>Create Account</button>

        <div style={S.authSwitch}>
          Already have an account?{" "}
          <span style={S.authLink} onClick={() => setPage("login")}>Sign in</span>
        </div>
      </div>
    </div>
  );
}