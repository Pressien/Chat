import React, { useState } from "react";
import "./login.css";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (name.trim()) onLogin(name.trim());
  };

  return (
    <div className="login-root">
      <form className="login-card" onSubmit={submit}>
        <h2>Welcome</h2>
        <p className="muted">Enter your name to start</p>
        <input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Enter Chat</button>
      </form>
    </div>
  );
}
