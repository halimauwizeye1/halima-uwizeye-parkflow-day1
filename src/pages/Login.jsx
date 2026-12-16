import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    if (!identity.trim() || !password.trim()) {
      setError("Please enter your email or phone number and password.");
      return;
    }
    onLogin(identity.trim());
  }

  return (
    <div className="login-page">
      <section className="login-visual">
        <div className="login-brand">
          <div className="brand-mark large"><span>🚘</span><b>P</b></div>
          <div className="brand-name">Park<span>Flow</span></div>
          <p>Parking Management Platform</p>
          <em>Manage. Park. Flow.</em>
        </div>
        <div className="visual-parking-lines" />
      </section>
      <section className="login-panel">
        <div className="login-card">
          <div className="mobile-brand"><div className="brand-name">Park<span>Flow</span></div><small>Parking Management Platform</small></div>
          <h1>Welcome Back!</h1>
          <p className="muted">Sign in to continue with ParkFlow.</p>
          <form onSubmit={submit}>
            <label className="input-wrap"><span>✉</span><input value={identity} onChange={(e) => setIdentity(e.target.value)} placeholder="Email or phone number" aria-label="Email or phone number" /></label>
            <label className="input-wrap"><span>♙</span><input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" aria-label="Password" /><button type="button" className="show-password" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button></label>
            <div className="login-options"><label className="remember"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label><button type="button" className="text-button" onClick={() => setError("Please contact your ParkFlow administrator to reset your password.")}>Forgot password?</button></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="primary-button login-button" type="submit">↪ &nbsp; Login</button>
          </form>
          <div className="login-bottom"><span>Don't have an account?</span><button className="text-button" onClick={() => setError("Contact your ParkFlow administrator to create an account.")}>Contact your administrator</button></div>
          <p className="demo-hint">Demo prototype: enter any email/phone and password.</p>
        </div>
      </section>
    </div>
  );
}
