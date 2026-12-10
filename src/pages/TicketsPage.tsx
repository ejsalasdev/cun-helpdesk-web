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

interface TicketsPageProps {
  equipments: Equipment[];
  tickets: Ticket[];
  canDelete: boolean;
  onRefresh: () => Promise<void>;
  onNotify: (message: string, isError?: boolean) => void;
}

const STATUSES: TicketStatus[] = [
  "ABIERTO",
  "EN_PROGRESO",
  "ESPERANDO_REPUESTO",
  "RESUELTO",
  "CERRADO",
];

const PRIORITIES: TicketPriority[] = ["BAJA", "MEDIA", "ALTA", "CRITICA"];

export function TicketsPage({
  equipments,
  tickets,
  canDelete,
  onRefresh,
  onNotify,
}: TicketsPageProps) {
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "">("");
  const [priorityFilter, setPriorityFilter] = useState<TicketPriority | "">("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Ticket | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [equipmentId, setEquipmentId] = useState<number>(equipments[0]?.id ?? 1);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TicketStatus>("ABIERTO");
  const [priority, setPriority] = useState<TicketPriority>("MEDIA");
  const [technician, setTechnician] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [estimatedCost, setEstimatedCost] = useState("");

  const equipmentMap = new Map(equipments.map((eq) => [eq.id, eq]));

  const visibleTickets = tickets.filter((ticket) => {
    if (statusFilter && ticket.status !== statusFilter) return false;
    if (priorityFilter && ticket.priority !== priorityFilter) return false;
    return true;
  });

  const openCreate = () => {
    setEditing(null);
    setEquipmentId(equipments[0]?.id ?? 1);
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
    setEquipmentId(ticket.equipment_id);
    setTitle(ticket.title);
    setDescription(ticket.description);
    setStatus(ticket.status);
    setPriority(ticket.priority);
    setTechnician(ticket.assigned_technician ?? "");
    setDiagnosis(ticket.diagnosis ?? "");
    setEstimatedCost(ticket.estimated_cost ?? "");
    setModalOpen(true);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const parsedCost = estimatedCost.trim() ? Number(estimatedCost) : null;
      if (editing) {
        const payload: TicketUpdatePayload = {
          equipment_id: equipmentId,
          title,
          description,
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
          equipment_id: equipmentId,
          title,
          description,
          priority,
          assigned_technician: technician.trim() || null,
          diagnosis: diagnosis.trim() || null,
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
            Tickets de Mantenimiento ({visibleTickets.length})
          </h2>
          <select
            aria-label="Filtrar por estado"
            className="m3-field__control"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TicketStatus | "")}
          >
            <option value="">Todos los estados</option>
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por prioridad"
            className="m3-field__control"
            value={priorityFilter}
            onChange={(e) =>
              setPriorityFilter(e.target.value as TicketPriority | "")
            }
          >
            <option value="">Todas las prioridades</option>
            {PRIORITIES.map((pr) => (
              <option key={pr} value={pr}>
                {pr}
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
        <div className="m3-table-wrap">
          <table className="m3-table">
            <thead>
              <tr>
                <th className="m3-table__th">ID</th>
                <th className="m3-table__th">Asunto</th>
                <th className="m3-table__th">Equipo</th>
                <th className="m3-table__th">Estado</th>
                <th className="m3-table__th">Prioridad</th>
                <th className="m3-table__th">Costo Est.</th>
                <th className="m3-table__th">Acciones</th>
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
                    <td className="m3-table__td m3-table__mono">
                      {ticket.estimated_cost
                        ? `$${Number(ticket.estimated_cost).toLocaleString("es-CO")}`
                        : "—"}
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
              value={equipmentId}
              onChange={(e) => setEquipmentId(Number(e.target.value))}
            >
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
                      {st}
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
                    {pr}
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
              <input
                id="ticket-tech"
                className="m3-field__control"
                value={technician}
                onChange={(e) => setTechnician(e.target.value)}
              />
            </div>

            <div className="m3-field">
              <label className="m3-field__label" htmlFor="ticket-cost">
                Costo estimado (COP)
              </label>
              <input
                id="ticket-cost"
                type="number"
                min={0}
                step="0.01"
                className="m3-field__control"
                value={estimatedCost}
                onChange={(e) => setEstimatedCost(e.target.value)}
              />
            </div>
          </div>

          <div className="m3-field">
            <label className="m3-field__label" htmlFor="ticket-diagnosis">
              Diagnóstico / Notas de solución
            </label>
            <textarea
              id="ticket-diagnosis"
              className="m3-field__control m3-field__control--textarea"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
            />
          </div>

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
