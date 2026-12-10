import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  KeyRound,
  LayoutDashboard,
  LogOut,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Ticket as TicketIcon,
  Users,
} from "lucide-react";
import { helpdeskApi } from "./api/helpdesk";
import { ApiError, clearStoredToken, getStoredToken } from "./api/http";
import { ModalDialog } from "./components/ModalDialog";
import { ClientsPage } from "./pages/ClientsPage";
import { DashboardPage } from "./pages/DashboardPage";
import { EquipmentsPage } from "./pages/EquipmentsPage";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { TicketsPage } from "./pages/TicketsPage";
import type {
  AuthUser,
  Client,
  Equipment,
  HealthStatus,
  Ticket,
} from "./types/domain";

type NavView = "dashboard" | "tickets" | "equipments" | "clients";

const VIEW_PATHS: Record<NavView, string> = {
  dashboard: "/portal",
  tickets: "/portal/tickets",
  equipments: "/portal/equipos",
  clients: "/portal/clientes",
};

function resolveViewFromPath(pathname: string): NavView {
  if (pathname.startsWith("/portal/tickets")) return "tickets";
  if (pathname.startsWith("/portal/equipos")) return "equipments";
  if (pathname.startsWith("/portal/clientes")) return "clients";
  return "dashboard";
}

const VIEW_TITLES: Record<NavView, { title: string; subtitle: string }> = {
  dashboard: {
    title: "Panel de Control",
    subtitle: "Resumen operativo de soporte técnico y mantenimiento",
  },
  tickets: {
    title: "Órdenes de Servicio",
    subtitle: "Gestión de incidencias, diagnósticos y costos",
  },
  equipments: {
    title: "Equipos",
    subtitle: "Computadores, portátiles e impresoras bajo soporte",
  },
  clients: {
    title: "Clientes",
    subtitle: "Empresas y personas registradas",
  },
};

export function App() {
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(
    () => getStoredToken() !== null,
  );
  const [showLogin, setShowLogin] = useState<boolean>(() =>
    window.location.pathname.startsWith("/portal"),
  );
  const [view, setView] = useState<NavView>(() =>
    resolveViewFromPath(window.location.pathname),
  );
  const [clients, setClients] = useState<Client[]>([]);
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [pwdModalOpen, setPwdModalOpen] = useState(false);
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [pwdSubmitting, setPwdSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    message: string;
    isError: boolean;
  } | null>(null);

  const notify = useCallback((message: string, isError = false) => {
    setSnackbar({ message, isError });
    window.setTimeout(() => setSnackbar(null), 4000);
  }, []);

  const navigatePanel = useCallback((target: NavView) => {
    const targetPath = VIEW_PATHS[target];
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, "", targetPath);
    }
    setView(target);
  }, []);

  const openPortalRoute = useCallback(() => {
    if (!window.location.pathname.startsWith("/portal")) {
      window.history.pushState(null, "", "/portal");
    }
    setShowLogin(true);
  }, []);

  const openHomeRoute = useCallback(() => {
    if (window.location.pathname !== "/") {
      window.history.pushState(null, "", "/");
    }
    setShowLogin(false);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setShowLogin(path.startsWith("/portal"));
      setView(resolveViewFromPath(path));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleLogout = useCallback(() => {
    clearStoredToken();
    setAuthUser(null);
    setClients([]);
    setEquipments([]);
    setTickets([]);
    setView("dashboard");
    openHomeRoute();
  }, [openHomeRoute]);

  const fetchSnapshot = useCallback(async () => {
    const [healthRes, clientsRes, equipmentsRes, ticketsRes] =
      await Promise.all([
        helpdeskApi.getHealth(),
        helpdeskApi.listClients(),
        helpdeskApi.listEquipments(),
        helpdeskApi.listTickets(),
      ]);
    setHealth(healthRes);
    setClients(clientsRes);
    setEquipments(equipmentsRes);
    setTickets(ticketsRes);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      await fetchSnapshot();
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        handleLogout();
        notify("Sesión expirada. Inicia sesión nuevamente.", true);
        return;
      }
      notify(
        error instanceof Error
          ? error.message
          : "No se pudo conectar con la API",
        true,
      );
    } finally {
      setLoading(false);
    }
  }, [fetchSnapshot, handleLogout, notify]);

  useEffect(() => {
    if (!getStoredToken()) return;
    let active = true;
    helpdeskApi
      .getMe()
      .then((user) => {
        if (active) setAuthUser(user);
      })
      .catch(() => {
        if (active) clearStoredToken();
      })
      .finally(() => {
        if (active) setAuthChecking(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!authUser) return;
    let active = true;
    fetchSnapshot()
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof ApiError && error.status === 401) {
          handleLogout();
          return;
        }
        notify(
          error instanceof Error
            ? error.message
            : "No se pudo conectar con la API",
          true,
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authUser, fetchSnapshot, handleLogout, notify]);

  if (authChecking) {
    return (
      <main className="m3-login">
        <p className="m3-login__subtitle">Verificando sesión...</p>
      </main>
    );
  }

  if (!authUser) {
    return showLogin ? (
      <LoginPage
        onLoginSuccess={(user) => {
          setLoading(true);
          setAuthUser(user);
          if (!window.location.pathname.startsWith("/portal")) {
            window.history.replaceState(null, "", "/portal");
          }
          setShowLogin(false);
        }}
        onBackHome={openHomeRoute}
      />
    ) : (
      <HomePage onOpenLogin={openPortalRoute} />
    );
  }

  const currentMeta = VIEW_TITLES[view];
  const canDelete = authUser.role === "ADMIN";
  const showPasswordModal = pwdModalOpen || authUser.must_change_password;

  const handlePasswordChange = async (event: FormEvent) => {
    event.preventDefault();
    setPwdSubmitting(true);
    try {
      const updatedUser = await helpdeskApi.changePassword(currentPwd, newPwd);
      setAuthUser(updatedUser);
      setCurrentPwd("");
      setNewPwd("");
      setPwdModalOpen(false);
      notify("Contraseña actualizada correctamente");
    } catch (error) {
      notify(
        error instanceof Error
          ? error.message
          : "No se pudo actualizar la contraseña",
        true,
      );
    } finally {
      setPwdSubmitting(false);
    }
  };

  return (
    <div className="m3-shell">
      <aside className="m3-rail" aria-label="Navegación principal">
        <div
          className="m3-rail__brand"
          title="ESM Soluciones · Portal Help Desk"
        >
          <img
            src="/favicon.svg"
            alt="ESM Soluciones"
            className="m3-rail__brand-img"
          />
        </div>
        <nav className="m3-rail__nav">
          <button
            type="button"
            className={`m3-rail__item ${
              view === "dashboard" ? "m3-rail__item--active" : ""
            }`}
            onClick={() => navigatePanel("dashboard")}
          >
            <span className="m3-rail__indicator">
              <LayoutDashboard size={20} />
            </span>
            Inicio
          </button>

          <button
            type="button"
            className={`m3-rail__item ${
              view === "tickets" ? "m3-rail__item--active" : ""
            }`}
            onClick={() => navigatePanel("tickets")}
          >
            <span className="m3-rail__indicator">
              <TicketIcon size={20} />
            </span>
            Tickets
          </button>

          <button
            type="button"
            className={`m3-rail__item ${
              view === "equipments" ? "m3-rail__item--active" : ""
            }`}
            onClick={() => navigatePanel("equipments")}
          >
            <span className="m3-rail__indicator">
              <Monitor size={20} />
            </span>
            Equipos
          </button>

          <button
            type="button"
            className={`m3-rail__item ${
              view === "clients" ? "m3-rail__item--active" : ""
            }`}
            onClick={() => navigatePanel("clients")}
          >
            <span className="m3-rail__indicator">
              <Users size={20} />
            </span>
            Clientes
          </button>
        </nav>
      </aside>

      <main className="m3-workspace">
        <header className="m3-topbar">
          <div className="m3-topbar__titles">
            <h1 className="m3-topbar__title">{currentMeta.title}</h1>
            <p className="m3-topbar__subtitle">{currentMeta.subtitle}</p>
          </div>
          <div className="m3-topbar__actions">
            {health?.database === "connected" && (
              <span className="m3-status-dot" title="Servicio operativo">
                En línea
              </span>
            )}

            <span className="m3-user-pill">
              <ShieldCheck size={14} />
              {authUser.full_name}
              <span
                className={`m3-chip ${
                  canDelete ? "m3-chip--info" : "m3-chip--neutral"
                }`}
              >
                {authUser.role}
              </span>
            </span>

            <button
              type="button"
              className="m3-btn m3-btn--outlined"
              onClick={() => void loadAll()}
              disabled={loading}
            >
              <RefreshCw size={15} />
              {loading ? "Sincronizando..." : "Actualizar"}
            </button>

            <button
              type="button"
              className="m3-btn m3-btn--outlined"
              onClick={() => setPwdModalOpen(true)}
              title="Cambiar contraseña"
            >
              <KeyRound size={15} />
              Cambiar clave
            </button>

            <button
              type="button"
              className="m3-btn m3-btn--outlined"
              onClick={handleLogout}
              title="Cerrar sesión"
            >
              <LogOut size={15} />
              Salir
            </button>
          </div>
        </header>

        {view === "dashboard" && (
          <DashboardPage
            clients={clients}
            equipments={equipments}
            tickets={tickets}
            loading={loading}
            onNavigateTickets={() => navigatePanel("tickets")}
          />
        )}

        {view === "tickets" && (
          <TicketsPage
            equipments={equipments}
            tickets={tickets}
            canDelete={canDelete}
            onRefresh={loadAll}
            onNotify={notify}
          />
        )}

        {view === "equipments" && (
          <EquipmentsPage
            clients={clients}
            equipments={equipments}
            canDelete={canDelete}
            onRefresh={loadAll}
            onNotify={notify}
          />
        )}

        {view === "clients" && (
          <ClientsPage
            clients={clients}
            canDelete={canDelete}
            onRefresh={loadAll}
            onNotify={notify}
          />
        )}
      </main>

      {snackbar && (
        <div
          className={`m3-snackbar ${
            snackbar.isError ? "m3-snackbar--error" : ""
          }`}
          role="status"
        >
          {snackbar.message}
        </div>
      )}

      <ModalDialog
        open={showPasswordModal}
        title={
          authUser.must_change_password
            ? "Cambio obligatorio de contraseña temporal"
            : "Cambiar contraseña"
        }
        onClose={() => {
          if (!authUser.must_change_password) setPwdModalOpen(false);
        }}
      >
        <form
          className="m3-form"
          onSubmit={(e) => void handlePasswordChange(e)}
        >
          {authUser.must_change_password && (
            <p className="m3-topbar__subtitle">
              Por seguridad, actualiza tu contraseña temporal antes de continuar.
            </p>
          )}
          <div className="m3-field">
            <label className="m3-field__label" htmlFor="pwd-current">
              Contraseña actual *
            </label>
            <input
              id="pwd-current"
              type="password"
              className="m3-field__control"
              required
              minLength={6}
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
            />
          </div>

          <div className="m3-field">
            <label className="m3-field__label" htmlFor="pwd-new">
              Nueva contraseña (mín. 8 caracteres) *
            </label>
            <input
              id="pwd-new"
              type="password"
              className="m3-field__control"
              required
              minLength={8}
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
            />
          </div>

          <div className="m3-dialog__footer">
            {!authUser.must_change_password && (
              <button
                type="button"
                className="m3-btn m3-btn--outlined"
                onClick={() => setPwdModalOpen(false)}
              >
                Cancelar
              </button>
            )}
            <button
              type="submit"
              className="m3-btn m3-btn--filled"
              disabled={pwdSubmitting}
            >
              {pwdSubmitting ? "Guardando..." : "Actualizar contraseña"}
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}

export default App;
