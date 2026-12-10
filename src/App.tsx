import { useCallback, useEffect, useState } from "react";
import {
  LayoutDashboard,
  Monitor,
  RefreshCw,
  Ticket as TicketIcon,
  Users,
  Wrench,
} from "lucide-react";
import { helpdeskApi } from "./api/helpdesk";
import { ClientsPage } from "./pages/ClientsPage";
import { DashboardPage } from "./pages/DashboardPage";
import { EquipmentsPage } from "./pages/EquipmentsPage";
import { TicketsPage } from "./pages/TicketsPage";
import type { Client, Equipment, HealthStatus, Ticket } from "./types/domain";

type NavView = "dashboard" | "tickets" | "equipments" | "clients";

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
  const [view, setView] = useState<NavView>("dashboard");
  const [clients, setClients] = useState<Client[]>([]);
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState<{
    message: string;
    isError: boolean;
  } | null>(null);

  const notify = useCallback((message: string, isError = false) => {
    setSnackbar({ message, isError });
    window.setTimeout(() => setSnackbar(null), 4000);
  }, []);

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
      notify(
        error instanceof Error
          ? error.message
          : "No se pudo conectar con la API",
        true,
      );
    } finally {
      setLoading(false);
    }
  }, [fetchSnapshot, notify]);

  useEffect(() => {
    let active = true;
    fetchSnapshot()
      .catch((error: unknown) => {
        if (active) {
          notify(
            error instanceof Error
              ? error.message
              : "No se pudo conectar con la API",
            true,
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchSnapshot, notify]);

  const currentMeta = VIEW_TITLES[view];

  return (
    <div className="m3-shell">
      <aside className="m3-rail" aria-label="Navegación principal">
        <div className="m3-rail__brand" title="TechCare Help Desk">
          <Wrench size={22} />
        </div>
        <nav className="m3-rail__nav">
          <button
            type="button"
            className={`m3-rail__item ${
              view === "dashboard" ? "m3-rail__item--active" : ""
            }`}
            onClick={() => setView("dashboard")}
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
            onClick={() => setView("tickets")}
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
            onClick={() => setView("equipments")}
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
            onClick={() => setView("clients")}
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
            <button
              type="button"
              className="m3-btn m3-btn--outlined"
              onClick={() => void loadAll()}
              disabled={loading}
            >
              <RefreshCw size={15} />
              {loading ? "Sincronizando..." : "Actualizar"}
            </button>
          </div>
        </header>

        {view === "dashboard" && (
          <DashboardPage
            clients={clients}
            equipments={equipments}
            tickets={tickets}
            health={health}
            onNavigateTickets={() => setView("tickets")}
          />
        )}

        {view === "tickets" && (
          <TicketsPage
            equipments={equipments}
            tickets={tickets}
            onRefresh={loadAll}
            onNotify={notify}
          />
        )}

        {view === "equipments" && (
          <EquipmentsPage
            clients={clients}
            equipments={equipments}
            onRefresh={loadAll}
            onNotify={notify}
          />
        )}

        {view === "clients" && (
          <ClientsPage
            clients={clients}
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
    </div>
  );
}

export default App;
