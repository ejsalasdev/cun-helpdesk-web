import { useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { helpdeskApi } from "../api/helpdesk";
import { ModalDialog } from "../components/ModalDialog";
import { TicketPriorityChip, TicketStatusChip } from "../components/StatusChip";
import type {
  Equipment,
  Ticket,
  TicketPriority,
  TicketStatus,
  TicketUpdatePayload,
} from "../types/domain";
import {
  TEAM_TECHNICIANS,
  TICKET_PRIORITY_LABELS,
  TICKET_STATUS_LABELS,
  formatCop,
} from "../utils/labels";

interface TicketsPageProps {
  equipments: Equipment[];
  tickets: Ticket[];
  canDelete: boolean;
  onRefresh: () => Promise<void>;
  onNotify: (message: string, isError?: boolean) => void;
}

const STATUSES = Object.keys(TICKET_STATUS_LABELS) as TicketStatus[];
const PRIORITIES = Object.keys(TICKET_PRIORITY_LABELS) as TicketPriority[];

export function TicketsPage({
  equipments,
  tickets,
  canDelete,
  onRefresh,
  onNotify,
}: TicketsPageProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "">("");
  const [priorityFilter, setPriorityFilter] = useState<TicketPriority | "">("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Ticket | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [equipmentId, setEquipmentId] = useState<string>("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TicketStatus>("ABIERTO");
  const [priority, setPriority] = useState<TicketPriority>("MEDIA");
  const [technician, setTechnician] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [estimatedCost, setEstimatedCost] = useState("");

  const equipmentMap = new Map(equipments.map((eq) => [eq.id, eq]));

  const normalizedQuery = search.trim().toLowerCase();
  const visibleTickets = tickets.filter((ticket) => {
    if (statusFilter && ticket.status !== statusFilter) return false;
    if (priorityFilter && ticket.priority !== priorityFilter) return false;
    if (normalizedQuery) {
      const eq = equipmentMap.get(ticket.equipment_id);
      const haystack = [
        `#${ticket.id}`,
        ticket.title,
        ticket.assigned_technician ?? "",
        eq ? `${eq.brand} ${eq.model} ${eq.serial_number}` : "",
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const openCreate = () => {
    setEditing(null);
    setEquipmentId("");
    setTitle("");
    setDescription("");
    setStatus("ABIERTO");
    setPriority("MEDIA");
    setTechnician("");
    setDiagnosis("");
    setEstimatedCost("");
    setModalOpen(true);
  };

  const openEdit = (ticket: Ticket) => {
    setEditing(ticket);
    setEquipmentId(String(ticket.equipment_id));
    setTitle(ticket.title);
    setDescription(ticket.description);
    setStatus(ticket.status);
    setPriority(ticket.priority);
    setTechnician(ticket.assigned_technician ?? "");
    setDiagnosis(ticket.diagnosis ?? "");
    setEstimatedCost(
      ticket.estimated_cost ? String(Math.round(Number(ticket.estimated_cost))) : "",
    );
    setModalOpen(true);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!equipmentId) {
      onNotify("Selecciona un equipo antes de guardar.", true);
      return;
    }
    setSubmitting(true);
    try {
      const parsedCost = estimatedCost.trim() ? Number(estimatedCost) : null;
      const numericEqId = Number(equipmentId);
      if (editing) {
        const payload: TicketUpdatePayload = {
          equipment_id: numericEqId,
          title: title.trim(),
          description: description.trim(),
          status,
          priority,
          assigned_technician: technician.trim() || null,
          diagnosis: diagnosis.trim() || null,
          estimated_cost: parsedCost,
        };
        await helpdeskApi.updateTicket(editing.id, payload);
        onNotify("Ticket actualizado correctamente");
      } else {
        await helpdeskApi.createTicket({
          equipment_id: numericEqId,
          title: title.trim(),
          description: description.trim(),
          priority,
          assigned_technician: technician.trim() || null,
          estimated_cost: parsedCost,
        });
        onNotify("Ticket creado correctamente");
      }
      setModalOpen(false);
      await onRefresh();
    } catch (error) {
      onNotify(
        error instanceof Error ? error.message : "Error al guardar ticket",
        true,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (ticket: Ticket) => {
    if (!window.confirm(`¿Eliminar el ticket #${ticket.id} "${ticket.title}"?`)) {
      return;
    }
    try {
      await helpdeskApi.deleteTicket(ticket.id);
      onNotify("Ticket eliminado");
      await onRefresh();
    } catch (error) {
      onNotify(
        error instanceof Error ? error.message : "Error al eliminar ticket",
        true,
      );
    }
  };

  return (
    <section className="m3-surface">
      <div className="m3-toolbar">
        <div className="m3-toolbar__filters">
          <h2 className="m3-toolbar__title">
            Tickets ({visibleTickets.length})
          </h2>
          <input
            type="search"
            aria-label="Buscar tickets"
            className="m3-field__control m3-field__control--inline"
            placeholder="Buscar asunto, equipo o técnico..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            aria-label="Filtrar por estado"
            className="m3-field__control m3-field__control--inline"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TicketStatus | "")}
          >
            <option value="">Todos los estados</option>
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {TICKET_STATUS_LABELS[st]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por prioridad"
            className="m3-field__control m3-field__control--inline"
            value={priorityFilter}
            onChange={(e) =>
              setPriorityFilter(e.target.value as TicketPriority | "")
            }
          >
            <option value="">Todas las prioridades</option>
            {PRIORITIES.map((pr) => (
              <option key={pr} value={pr}>
                {TICKET_PRIORITY_LABELS[pr]}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="m3-btn m3-btn--filled"
          onClick={openCreate}
          disabled={equipments.length === 0}
        >
          <Plus size={16} /> Nuevo ticket
        </button>
      </div>

      {visibleTickets.length === 0 ? (
        <p className="m3-empty">No hay tickets que coincidan con los filtros.</p>
      ) : (
        <>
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
                  <th className="m3-table__th m3-table__th--right">Costo Est.</th>
                  <th className="m3-table__th m3-table__th--right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {visibleTickets.map((ticket) => {
                  const eq = equipmentMap.get(ticket.equipment_id);
                  return (
                    <tr className="m3-table__row" key={ticket.id}>
                      <td className="m3-table__td m3-table__mono">#{ticket.id}</td>
                      <td className="m3-table__td">{ticket.title}</td>
                      <td className="m3-table__td">
                        {eq ? `${eq.brand} ${eq.model}` : `#${ticket.equipment_id}`}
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
                      <td className="m3-table__td m3-table__mono m3-table__td--right">
                        {formatCop(ticket.estimated_cost)}
                      </td>
                      <td className="m3-table__td">
                        <div className="m3-table__actions">
                          <button
                            type="button"
                            className="m3-btn m3-btn--icon"
                            onClick={() => openEdit(ticket)}
                            aria-label={`Editar ticket #${ticket.id}`}
                          >
                            <Pencil size={15} />
                          </button>
                          {canDelete && (
                            <button
                              type="button"
                              className="m3-btn m3-btn--icon m3-btn--danger"
                              onClick={() => void handleDelete(ticket)}
                              aria-label={`Eliminar ticket #${ticket.id}`}
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="m3-mobile-cards">
            {visibleTickets.map((ticket) => {
              const eq = equipmentMap.get(ticket.equipment_id);
              return (
                <article className="m3-mobile-card" key={ticket.id}>
                  <div className="m3-mobile-card__top">
                    <p className="m3-mobile-card__title">
                      <span className="m3-table__mono">#{ticket.id}</span> ·{" "}
                      {ticket.title}
                    </p>
                    <TicketPriorityChip priority={ticket.priority} />
                  </div>
                  <div className="m3-mobile-card__meta">
                    <TicketStatusChip status={ticket.status} />
                    <span>
                      {eq ? `${eq.brand} ${eq.model}` : `#${ticket.equipment_id}`}
                    </span>
                    <span>· {ticket.assigned_technician ?? "Sin asignar"}</span>
                  </div>
                  <div className="m3-mobile-card__footer">
                    <span className="m3-table__mono">
                      {formatCop(ticket.estimated_cost)}
                    </span>
                    <div className="m3-table__actions">
                      <button
                        type="button"
                        className="m3-btn m3-btn--icon"
                        onClick={() => openEdit(ticket)}
                        aria-label={`Editar ticket #${ticket.id}`}
                      >
                        <Pencil size={15} />
                      </button>
                      {canDelete && (
                        <button
                          type="button"
                          className="m3-btn m3-btn--icon m3-btn--danger"
                          onClick={() => void handleDelete(ticket)}
                          aria-label={`Eliminar ticket #${ticket.id}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      <ModalDialog
        open={modalOpen}
        title={editing ? `Editar ticket #${editing.id}` : "Crear ticket"}
        onClose={() => setModalOpen(false)}
      >
        <form className="m3-form" onSubmit={(e) => void handleSubmit(e)}>
          <div className="m3-field">
            <label className="m3-field__label" htmlFor="ticket-eq">
              Equipo *
            </label>
            <select
              id="ticket-eq"
              className="m3-field__control"
              required
              value={equipmentId}
              onChange={(e) => setEquipmentId(e.target.value)}
            >
              <option value="" disabled>
                Seleccionar equipo...
              </option>
              {equipments.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {eq.brand} {eq.model} ({eq.serial_number})
                </option>
              ))}
            </select>
          </div>

          <div className="m3-field">
            <label className="m3-field__label" htmlFor="ticket-title">
              Título del fallo *
            </label>
            <input
              id="ticket-title"
              className="m3-field__control"
              required
              minLength={4}
              maxLength={150}
              placeholder="Ej. Atasco constante de papel en bandeja"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="m3-field">
            <label className="m3-field__label" htmlFor="ticket-desc">
              Descripción *
            </label>
            <textarea
              id="ticket-desc"
              className="m3-field__control m3-field__control--textarea"
              required
              minLength={5}
              placeholder="Describe los síntomas reportados por el cliente..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="m3-form__row">
            {editing && (
              <div className="m3-field">
                <label className="m3-field__label" htmlFor="ticket-status">
                  Estado
                </label>
                <select
                  id="ticket-status"
                  className="m3-field__control"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TicketStatus)}
                >
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {TICKET_STATUS_LABELS[st]}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="m3-field">
              <label className="m3-field__label" htmlFor="ticket-priority">
                Prioridad
              </label>
              <select
                id="ticket-priority"
                className="m3-field__control"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TicketPriority)}
              >
                {PRIORITIES.map((pr) => (
                  <option key={pr} value={pr}>
                    {TICKET_PRIORITY_LABELS[pr]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="m3-form__row">
            <div className="m3-field">
              <label className="m3-field__label" htmlFor="ticket-tech">
                Técnico asignado
              </label>
              <select
                id="ticket-tech"
                className="m3-field__control"
                value={technician}
                onChange={(e) => setTechnician(e.target.value)}
              >
                <option value="">Sin asignar</option>
                {TEAM_TECHNICIANS.map((tech) => (
                  <option key={tech} value={tech}>
                    {tech}
                  </option>
                ))}
              </select>
            </div>

            <div className="m3-field">
              <label className="m3-field__label" htmlFor="ticket-cost">
                Costo estimado (COP)
              </label>
              <input
                id="ticket-cost"
                type="number"
                min={0}
                step="1000"
                className="m3-field__control"
                placeholder="Ej. 120000"
                value={estimatedCost}
                onChange={(e) => setEstimatedCost(e.target.value)}
              />
            </div>
          </div>

          {editing && (
            <div className="m3-field">
              <label className="m3-field__label" htmlFor="ticket-diagnosis">
                Diagnóstico / Notas de solución
              </label>
              <textarea
                id="ticket-diagnosis"
                className="m3-field__control m3-field__control--textarea"
                placeholder="Registra el hallazgo técnico y la solución aplicada..."
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
              />
            </div>
          )}

          <div className="m3-dialog__footer">
            <button
              type="button"
              className="m3-btn m3-btn--outlined"
              onClick={() => setModalOpen(false)}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="m3-btn m3-btn--filled"
              disabled={submitting}
            >
              {submitting ? "Guardando..." : "Guardar"}
            </button>
          </div>
        </form>
      </ModalDialog>
    </section>
  );
}
