import "../App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin() {
    setError("");

    try {
      const response = await api.post("/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      navigate("/dashboard");
    } catch {
      setError("Email ou password inválidos");
    }
  }

  return (
    <div className="page">
      <div className="login">
        <h5 className="dados">Registre os seus dados</h5>

        <div className="input">
          <input
            className="input__done"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="input__done"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login__btn" onClick={handleLogin}>
            Login
          </button>

          {error && <p style={{ color: "red", fontSize: "10px" }}>{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default Login;
