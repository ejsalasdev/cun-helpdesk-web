import { AlertTriangle, CheckCircle2, Monitor, Ticket as TicketIcon, Users } from "lucide-react";
import { TicketPriorityChip, TicketStatusChip } from "../components/StatusChip";
import type { Client, Equipment, HealthStatus, Ticket } from "../types/domain";

interface DashboardPageProps {
  clients: Client[];
  equipments: Equipment[];
  tickets: Ticket[];
  health: HealthStatus | null;
  onNavigateTickets: () => void;
}

export function DashboardPage({
  clients,
  equipments,
  tickets,
  health,
  onNavigateTickets,
}: DashboardPageProps) {
  const activeCount = tickets.filter(
    (t) => t.status !== "RESUELTO" && t.status !== "CERRADO",
  ).length;
  const criticalCount = tickets.filter(
    (t) =>
      (t.priority === "CRITICA" || t.priority === "ALTA") &&
      t.status !== "CERRADO",
  ).length;
  const equipmentMap = new Map(equipments.map((eq) => [eq.id, eq]));

  return (
    <>
      <section className="m3-kpi-grid" aria-label="Indicadores principales">
        <article className="m3-kpi m3-kpi--accent">
          <div>
            <p className="m3-kpi__label">Tickets Activos</p>
            <p className="m3-kpi__value">{activeCount}</p>
          </div>
          <div className="m3-kpi__icon">
            <TicketIcon size={20} />
          </div>
        </article>

        <article className="m3-kpi">
          <div>
            <p className="m3-kpi__label">Prioridad Alta / Crítica</p>
            <p className="m3-kpi__value">{criticalCount}</p>
          </div>
          <div className="m3-kpi__icon">
            <AlertTriangle size={20} />
          </div>
        </article>

        <article className="m3-kpi">
          <div>
            <p className="m3-kpi__label">Equipos Registrados</p>
            <p className="m3-kpi__value">{equipments.length}</p>
          </div>
          <div className="m3-kpi__icon">
            <Monitor size={20} />
          </div>
        </article>

        <article className="m3-kpi">
          <div>
            <p className="m3-kpi__label">Clientes Activos</p>
            <p className="m3-kpi__value">{clients.length}</p>
          </div>
          <div className="m3-kpi__icon">
            <Users size={20} />
          </div>
        </article>
      </section>

      <section className="m3-surface">
        <div className="m3-toolbar">
          <div>
            <h2 className="m3-toolbar__title">Órdenes de Mantenimiento Recientes</h2>
          </div>
          <div className="m3-toolbar__actions">
            {health && (
              <span
                className={`m3-chip ${
                  health.database === "connected"
                    ? "m3-chip--success"
                    : "m3-chip--error"
                }`}
              >
                <CheckCircle2 size={13} />
                API {health.status.toUpperCase()} · BD {health.database}
              </span>
            )}
            <button
              type="button"
              className="m3-btn m3-btn--tonal"
              onClick={onNavigateTickets}
            >
              Ver todos los tickets
            </button>
          </div>
        </div>

        {tickets.length === 0 ? (
          <p className="m3-empty">No hay tickets registrados todavía.</p>
        ) : (
          <div className="m3-table-wrap">
            <table className="m3-table">
              <thead>
                <tr>
                  <th className="m3-table__th">ID</th>
                  <th className="m3-table__th">Asunto</th>
                  <th className="m3-table__th">Equipo</th>
                  <th className="m3-table__th">Estado</th>
                  <th className="m3-table__th">Prioridad</th>
                  <th className="m3-table__th">Técnico</th>
                </tr>
              </thead>
              <tbody>
                {tickets.slice(0, 5).map((ticket) => {
                  const eq = equipmentMap.get(ticket.equipment_id);
                  return (
                    <tr className="m3-table__row" key={ticket.id}>
                      <td className="m3-table__td m3-table__mono">#{ticket.id}</td>
                      <td className="m3-table__td">{ticket.title}</td>
                      <td className="m3-table__td">
                        {eq ? `${eq.brand} ${eq.model}` : `Equipo #${ticket.equipment_id}`}
                      </td>
                      <td className="m3-table__td">
                        <TicketStatusChip status={ticket.status} />
                      </td>
                      <td className="m3-table__td">
                        <TicketPriorityChip priority={ticket.priority} />
                      </td>
                      <td className="m3-table__td">
                        {ticket.assigned_technician ?? "Sin asignar"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
