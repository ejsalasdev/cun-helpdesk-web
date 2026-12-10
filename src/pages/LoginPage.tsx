import { useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeOff, LogIn } from "lucide-react";
import { helpdeskApi } from "../api/helpdesk";
import { setStoredToken } from "../api/http";
import esmLogo from "../assets/esm-logo.png";
import type { AuthUser } from "../types/domain";

interface LoginPageProps {
  onLoginSuccess: (user: AuthUser) => void;
  onBackHome: () => void;
}

export function LoginPage({ onLoginSuccess, onBackHome }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const response = await helpdeskApi.login(email.trim(), password);
      setStoredToken(response.access_token);
      onLoginSuccess(response.user);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Credenciales inválidas.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="m3-login">
      <div className="m3-login__wrap">
        <button type="button" className="m3-login__back" onClick={onBackHome}>
          <ArrowLeft size={15} />
          Volver a ESM Soluciones
        </button>

        <section className="m3-login__card" aria-label="Iniciar sesión">
          <div className="m3-login__header">
            <img
              src={esmLogo}
              alt="ESM Soluciones"
              style={{ height: 52, width: "auto", objectFit: "contain" }}
            />
            <h1 className="m3-login__title">Portal Interno · Help Desk</h1>
            <p className="m3-login__subtitle">
              Acceso exclusivo para personal autorizado de ESM Soluciones
            </p>
          </div>

          {error && (
            <div className="m3-login__error" role="alert">
              {error}
            </div>
          )}

          <form className="m3-form" onSubmit={(e) => void handleSubmit(e)}>
            <div className="m3-field">
              <label className="m3-field__label" htmlFor="login-email">
                Correo corporativo *
              </label>
              <input
                id="login-email"
                type="email"
                className="m3-field__control"
                required
                autoComplete="email"
                placeholder="nombre@esmsoluciones.lat"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="m3-field">
              <label className="m3-field__label" htmlFor="login-password">
                Contraseña *
              </label>
              <div className="m3-password-wrap">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  className="m3-field__control"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="m3-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="m3-btn m3-btn--filled"
              disabled={submitting}
            >
              <LogIn size={16} />
              {submitting ? "Verificando..." : "Ingresar"}
            </button>
          </form>

          <p className="m3-login__hint">
            ¿Problemas de acceso? Contacta al administrador en{" "}
            <a href="mailto:contacto@esmsoluciones.lat" className="m3-link">
              contacto@esmsoluciones.lat
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
