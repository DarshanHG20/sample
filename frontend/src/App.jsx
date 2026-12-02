import { useState } from "react";

const API = "http://localhost:5000/api/auth";

export default function App() {
  const [mode, setMode] = useState("register");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setMessage("Please wait...");
    setSuccess(false);
    try {
      const response = await fetch(`${API}/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      setMessage(data.message);
      setSuccess(response.ok);
      if (response.ok && mode === "register") {
        setMode("login");
        setPassword("");
      }
      if (response.ok && mode === "login") setPassword("");
    } catch {
      setMessage("Backend connect agilla. Backend server run madi.");
    }
  }

  return <main className="page"><section className="card">
    <p className="tag">MERN PRACTICE</p>
    <h1>{mode === "register" ? "Create Account" : "Welcome Back"}</h1>
    <p className="sub">{mode === "register" ? "Register with username and password." : "Login with your account details."}</p>
    <div className="tabs">
      <button className={mode === "register" ? "active" : ""} onClick={() => {setMode("register");setMessage("");}}>Register</button>
      <button className={mode === "login" ? "active" : ""} onClick={() => {setMode("login");setMessage("");}}>Login</button>
    </div>
    <form onSubmit={submit}>
      <label>Username</label>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter username" minLength="3" required />
      <label>Password</label>
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimum 6 characters" minLength="6" required />
      <button className="submit" type="submit">{mode === "register" ? "Create Account" : "Login"}</button>
    </form>
    {message && <div className={success ? "message success" : "message"}>{message}</div>}
    <p className="note">Password is hashed before saving to MongoDB.</p>
  </section></main>;
}
