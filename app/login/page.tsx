"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    router.push("/gallery");
    router.refresh();
    setLoading(false);
  }

  return (
    <section className="page-hero">
      <div className="card" style={{ maxWidth: 520, margin: "0 auto" }}>
        <div className="auth-note">Private access only</div>
        <h1 className="section-title" style={{ marginTop: 16 }}>Welcome back</h1>
        <p className="section-text">Sign in to open your private memories gallery.</p>

        <form onSubmit={handleLogin}>
          <input
            className="input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="button" type="submit" disabled={loading}>
            {loading ? "Opening..." : "Login"}
          </button>
        </form>

        {message && <p className="small" style={{ marginTop: 14 }}>{message}</p>}
      </div>
    </section>
  );
}
