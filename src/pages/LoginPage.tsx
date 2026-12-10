import { useState, type FormEvent } from "react";
import { ArrowLeft, LogIn } from "lucide-react";
import { helpdeskApi } from "../api/helpdesk";
import { setStoredToken } from "../api/http";
import type { AuthUser } from "../types/domain";

interface LoginPageProps {
  onLoginSuccess: (user: AuthUser) => void;
  onBackHome: () => void;
}

export function LoginPage({ onLoginSuccess, onBackHome }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const performLogin = async (targetEmail: string, targetPassword: string) => {
    setError(null);
    setSubmitting(true);
    try {
      const response = await helpdeskApi.login(targetEmail, targetPassword);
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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void performLogin(email, password);
  };

  const fillDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <main className="m3-login">
      <section className="m3-login__card" aria-label="Iniciar sesión">
        <button
          type="button"
          className="m3-btn m3-btn--outlined"
          onClick={onBackHome}
          style={{ alignSelf: "flex-start" }}
        >
          <ArrowLeft size={15} />
          Volver al inicio
        </button>

        <div className="m3-login__header">
          <img
            src="/esm-logo.png"
            alt="ESM Soluciones"
            style={{ height: 52, width: "auto", objectFit: "contain" }}
          />
          <h1 className="m3-login__title">ESM Soluciones · Help Desk</h1>
          <p className="m3-login__subtitle">
            Inicia sesión para gestionar clientes, equipos y mantenimiento
          </p>
        </div>

        {error && (
          <div className="m3-login__error" role="alert">
            {error}
          </div>
        )}

        <form className="m3-form" onSubmit={handleSubmit}>
          <div className="m3-field">
            <label className="m3-field__label" htmlFor="login-email">
              Correo corporativo
            </label>
            <input
              id="login-email"
              type="email"
              className="m3-field__control"
              required
              autoComplete="email"
              placeholder="edgar.salas@cun.edu.co"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="m3-field">
            <label className="m3-field__label" htmlFor="login-password">
              Contraseña
            </label>
            <input
              id="login-password"
              type="password"
              className="m3-field__control"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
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

        <div className="m3-login__demo">
          <p className="m3-login__demo-label">Equipo del proyecto (acceso rápido):</p>
          <div className="m3-login__demo-actions">
            <button
              type="button"
              className="m3-btn m3-btn--tonal"
              onClick={() => fillDemo("edgar.salas@cun.edu.co", "Admin123!")}
            >
              Edgar (Admin)
            </button>
            <button
              type="button"
              className="m3-btn m3-btn--outlined"
              onClick={() =>
                fillDemo("john.mateusc@cun.edu.co", "Temporal2026!")
              }
            >
              John (Técnico)
            </button>
          </div>
          <button
            type="button"
            className="m3-btn m3-btn--outlined"
            onClick={() =>
              fillDemo("sebastian.mesag@cun.edu.co", "Temporal2026!")
            }
          >
            Sebastian (Técnico)
          </button>
        </div>
      </section>
    </main>
  );
}
