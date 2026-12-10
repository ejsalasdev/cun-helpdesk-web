import { useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { helpdeskApi } from "../api/helpdesk";
import { ModalDialog } from "../components/ModalDialog";
import type {
  Client,
  Equipment,
  EquipmentCategory,
  EquipmentPayload,
} from "../types/domain";

interface EquipmentsPageProps {
  clients: Client[];
  equipments: Equipment[];
  canDelete: boolean;
  onRefresh: () => Promise<void>;
  onNotify: (message: string, isError?: boolean) => void;
}

const CATEGORIES: EquipmentCategory[] = [
  "COMPUTADOR",
  "PORTATIL",
  "IMPRESORA",
  "RED",
  "OTRO",
];

export function EquipmentsPage({
  clients,
  equipments,
  canDelete,
  onRefresh,
  onNotify,
}: EquipmentsPageProps) {
  const [categoryFilter, setCategoryFilter] = useState<EquipmentCategory | "">("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Equipment | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<EquipmentPayload>({
    client_id: clients[0]?.id ?? 1,
    category: "COMPUTADOR",
    brand: "",
    model: "",
    serial_number: "",
    notes: "",
  });

  const clientMap = new Map(clients.map((c) => [c.id, c.name]));
  const visibleEquipments = categoryFilter
    ? equipments.filter((eq) => eq.category === categoryFilter)
    : equipments;

  const openCreate = () => {
    setEditing(null);
    setForm({
      client_id: clients[0]?.id ?? 1,
      category: "COMPUTADOR",
      brand: "",
      model: "",
      serial_number: "",
      notes: "",
    });
    setModalOpen(true);
  };

  const openEdit = (eq: Equipment) => {
    setEditing(eq);
    setForm({
      client_id: eq.client_id,
      category: eq.category,
      brand: eq.brand,
      model: eq.model,
      serial_number: eq.serial_number,
      notes: eq.notes ?? "",
    });
    setModalOpen(true);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const payload: EquipmentPayload = {
        ...form,
        notes: form.notes?.trim() ? form.notes.trim() : null,
      };
      if (editing) {
        await helpdeskApi.updateEquipment(editing.id, payload);
        onNotify("Equipo actualizado correctamente");
      } else {
        await helpdeskApi.createEquipment(payload);
        onNotify("Equipo registrado correctamente");
      }
      setModalOpen(false);
      await onRefresh();
    } catch (error) {
      onNotify(
        error instanceof Error ? error.message : "Error al guardar equipo",
        true,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (eq: Equipment) => {
    if (!window.confirm(`¿Eliminar el equipo "${eq.brand} ${eq.model}"?`)) {
      return;
    }
    try {
      await helpdeskApi.deleteEquipment(eq.id);
      onNotify("Equipo eliminado");
      await onRefresh();
    } catch (error) {
      onNotify(
        error instanceof Error ? error.message : "Error al eliminar equipo",
        true,
      );
    }
  };

  return (
    <section className="m3-surface">
      <div className="m3-toolbar">
        <div className="m3-toolbar__filters">
          <h2 className="m3-toolbar__title">
            Inventario de Equipos ({visibleEquipments.length})
          </h2>
          <select
            aria-label="Filtrar por categoría"
            className="m3-field__control"
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as EquipmentCategory | "")
            }
          >
            <option value="">Todas las categorías</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="m3-btn m3-btn--filled"
          onClick={openCreate}
          disabled={clients.length === 0}
        >
          <Plus size={16} /> Nuevo equipo
        </button>
      </div>

      {visibleEquipments.length === 0 ? (
        <p className="m3-empty">No hay equipos para el filtro seleccionado.</p>
      ) : (
        <div className="m3-table-wrap">
          <table className="m3-table">
            <thead>
              <tr>
                <th className="m3-table__th">ID</th>
                <th className="m3-table__th">Categoría</th>
                <th className="m3-table__th">Marca / Modelo</th>
                <th className="m3-table__th">N° Serie</th>
                <th className="m3-table__th">Cliente</th>
                <th className="m3-table__th">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {visibleEquipments.map((eq) => (
                <tr className="m3-table__row" key={eq.id}>
                  <td className="m3-table__td m3-table__mono">#{eq.id}</td>
                  <td className="m3-table__td">
                    <span className="m3-chip m3-chip--neutral">{eq.category}</span>
                  </td>
                  <td className="m3-table__td">
                    {eq.brand} {eq.model}
                  </td>
                  <td className="m3-table__td m3-table__mono">{eq.serial_number}</td>
                  <td className="m3-table__td">
                    {clientMap.get(eq.client_id) ?? `Cliente #${eq.client_id}`}
                  </td>
                  <td className="m3-table__td">
                    <div className="m3-table__actions">
                      <button
                        type="button"
                        className="m3-btn m3-btn--icon"
                        onClick={() => openEdit(eq)}
                        aria-label={`Editar ${eq.model}`}
                      >
                        <Pencil size={15} />
                      </button>
                      {canDelete && (
                        <button
                          type="button"
                          className="m3-btn m3-btn--icon m3-btn--danger"
                          onClick={() => void handleDelete(eq)}
                          aria-label={`Eliminar ${eq.model}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ModalDialog
        open={modalOpen}
        title={editing ? "Editar equipo" : "Registrar equipo"}
        onClose={() => setModalOpen(false)}
      >
        <form className="m3-form" onSubmit={(e) => void handleSubmit(e)}>
          <div className="m3-form__row">
            <div className="m3-field">
              <label className="m3-field__label" htmlFor="eq-client">
                Cliente propietario *
              </label>
              <select
                id="eq-client"
                className="m3-field__control"
                value={form.client_id}
                onChange={(e) =>
                  setForm({ ...form, client_id: Number(e.target.value) })
                }
              >
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="m3-field">
              <label className="m3-field__label" htmlFor="eq-category">
                Categoría *
              </label>
              <select
                id="eq-category"
                className="m3-field__control"
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as EquipmentCategory,
                  })
                }
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="m3-form__row">
            <div className="m3-field">
              <label className="m3-field__label" htmlFor="eq-brand">
                Marca *
              </label>
              <input
                id="eq-brand"
                className="m3-field__control"
                required
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
              />
            </div>

            <div className="m3-field">
              <label className="m3-field__label" htmlFor="eq-model">
                Modelo *
              </label>
              <input
                id="eq-model"
                className="m3-field__control"
                required
                value={form.model}
                onChange={(e) => setForm({ ...form, model: e.target.value })}
              />
            </div>
          </div>

          <div className="m3-field">
            <label className="m3-field__label" htmlFor="eq-serial">
              Número de serie *
            </label>
            <input
              id="eq-serial"
              className="m3-field__control"
              required
              minLength={3}
              value={form.serial_number}
              onChange={(e) =>
                setForm({ ...form, serial_number: e.target.value })
              }
            />
          </div>

          <div className="m3-field">
            <label className="m3-field__label" htmlFor="eq-notes">
              Notas técnicas
            </label>
            <textarea
              id="eq-notes"
              className="m3-field__control m3-field__control--textarea"
              maxLength={500}
              value={form.notes ?? ""}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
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
