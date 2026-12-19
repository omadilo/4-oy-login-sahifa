import { TbEyeglass } from "react-icons/tb";
import { PiEyesFill } from "react-icons/pi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showEye, setShowEye] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    const formData = new FormData(e.target);
    const loginBase = {
      login: formData.get("login")?.trim(),
      password: formData.get("password"),
    };

    if (!loginBase.login || !loginBase.password) {
      setErrorMsg("Login va parolni to‘liq kiriting.");
      return;
    }

    authLogin(loginBase);
  }

  async function authLogin(obj) {
    setLoading(true);
    try {
      const res = await fetch(
        "https://blogify-oquvchi.vercel.app/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(obj),
        },
      );

      if (!res.ok) {
        throw new Error("Login yoki parol noto‘g‘ri.");
      }

      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
      } else if (data.accessToken) {
        localStorage.setItem("token", data.accessToken);
      } else {
        localStorage.setItem("token", "logged_in");
      }

      navigate("/admin", { replace: true });
    } catch (error) {
      setErrorMsg(error.message || "Kirishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-glow login-glow--top" />
      <div className="login-glow login-glow--bottom" />

      <div className="login-card">
        <div className="login-header">
          <span className="login-badge">Admin Kirish</span>
          <h1 className="login-title">Login sahifa</h1>
          <p className="login-subtitle">
            Hisobingizga kirish uchun ma’lumotlarni kiriting
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-field">
            <label htmlFor="login-input" className="login-label">
              Login
            </label>
            <input
              id="login-input"
              type="text"
              name="login"
              placeholder="Loginni kiriting"
              autoComplete="username"
              className="login-input"
            />
          </div>

          <div className="login-field">
            <label htmlFor="password-input" className="login-label">
              Password
            </label>
            <div className="login-password-box">
              <input
                id="password-input"
                type={showEye ? "text" : "password"}
                name="password"
                placeholder="Parolni kiriting"
                autoComplete="current-password"
                className="login-password-input"
              />
              <button
                type="button"
                onClick={() => setShowEye(!showEye)}
                aria-label={
                  showEye ? "Parolni yashirish" : "Parolni ko‘rsatish"
                }
                className="login-eye-btn"
              >
                {showEye ? (
                  <PiEyesFill className="login-eye-icon" />
                ) : (
                  <TbEyeglass className="login-eye-icon" />
                )}
              </button>
            </div>
          </div>

          {errorMsg && <div className="login-error">{errorMsg}</div>}

          <button type="submit" disabled={loading} className="login-submit-btn">
            {loading ? "Kirilmoqda..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
