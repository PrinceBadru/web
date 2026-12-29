"use client";

import { useState } from "react";

export default function SignInPage() {
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  return (
    <main className="auth-page">
      <section className="auth-brand">
        <a className="landing-brand" href="/"><span>F</span><b>FlowDesk</b></a>
        <h1>Work stays in sequence,<br />even across time zones.</h1>
        <p>One ordered history for projects, decisions and handoffs.</p>
      </section>
      <section className="auth-card">
        <div className="auth-tabs"><button className={mode === "sign-in" ? "active" : ""} onClick={() => setMode("sign-in")}>Sign in</button><button className={mode === "sign-up" ? "active" : ""} onClick={() => setMode("sign-up")}>Create account</button></div>
        <label>Name {mode === "sign-up" && <input placeholder="Alex Morgan" />}</label>
        <label>Email <input type="email" placeholder="alex@acme.com" /></label>
        <label>Password <input type="password" placeholder="••••••••" /></label>
        <button className="auth-submit">{mode === "sign-in" ? "Continue" : "Create account"}</button>
        <a className="demo-link" href="/app">Continue with the demo workspace →</a>
      </section>
    </main>
  );
}
