import { useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { helpdeskApi } from "../api/helpdesk";
import { ModalDialog } from "../components/ModalDialog";
import type { Client, ClientPayload, ClientType } from "../types/domain";

interface ClientsPageProps {
  clients: Client[];
  canDelete: boolean;
  onRefresh: () => Promise<void>;
  onNotify: (message: string, isError?: boolean) => void;
}

const EMPTY_FORM: ClientPayload = {
  name: "",
  email: "",
  phone: "",
  client_type: "PERSONA",
  address: "",
};

export function ClientsPage({
  clients,
  canDelete,
  onRefresh,
  onNotify,
}: ClientsPageProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Client | null>(null);
  const [form, setForm] = useState<ClientPayload>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (client: Client) => {
    setEditing(client);
    setForm({
      name: client.name,
      email: client.email,
      phone: client.phone,
      client_type: client.client_type,
      address: client.address ?? "",
    });
    setModalOpen(true);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const payload: ClientPayload = {
        ...form,
        address: form.address?.trim() ? form.address.trim() : null,
      };
      if (editing) {
        await helpdeskApi.updateClient(editing.id, payload);
        onNotify("Cliente actualizado correctamente");
      } else {
        await helpdeskApi.createClient(payload);
        onNotify("Cliente registrado correctamente");
      }
      setModalOpen(false);
      await onRefresh();
    } catch (error) {
      onNotify(
        error instanceof Error ? error.message : "Error al guardar cliente",
        true,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (client: Client) => {
    if (!window.confirm(`¿Eliminar a "${client.name}" y sus equipos asociados?`)) {
      return;
    }
    try {
      await helpdeskApi.deleteClient(client.id);
      onNotify("Cliente eliminado");
      await onRefresh();
    } catch (error) {
      onNotify(
        error instanceof Error ? error.message : "Error al eliminar cliente",
        true,
      );
    }
  };

  return (
    <section className="m3-surface">
      <div className="m3-toolbar">
        <h2 className="m3-toolbar__title">Directorio de Clientes ({clients.length})</h2>
        <button type="button" className="m3-btn m3-btn--filled" onClick={openCreate}>
          <Plus size={16} /> Nuevo cliente
        </button>
      </div>

      {clients.length === 0 ? (
        <p className="m3-empty">No hay clientes registrados.</p>
      ) : (
        <div className="m3-table-wrap">
          <table className="m3-table">
            <thead>
              <tr>
                <th className="m3-table__th">ID</th>
                <th className="m3-table__th">Nombre / Razón social</th>
                <th className="m3-table__th">Tipo</th>
                <th className="m3-table__th">Correo</th>
                <th className="m3-table__th">Teléfono</th>
                <th className="m3-table__th">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr className="m3-table__row" key={client.id}>
                  <td className="m3-table__td m3-table__mono">#{client.id}</td>
                  <td className="m3-table__td">{client.name}</td>
                  <td className="m3-table__td">
                    <span
                      className={`m3-chip ${
                        client.client_type === "EMPRESA"
                          ? "m3-chip--info"
                          : "m3-chip--neutral"
                      }`}
                    >
                      {client.client_type}
                    </span>
                  </td>
                  <td className="m3-table__td m3-table__mono">{client.email}</td>
                  <td className="m3-table__td">{client.phone}</td>
                  <td className="m3-table__td">
                    <div className="m3-table__actions">
                      <button
                        type="button"
                        className="m3-btn m3-btn--icon"
                        onClick={() => openEdit(client)}
                        aria-label={`Editar ${client.name}`}
                      >
                        <Pencil size={15} />
                      </button>
                      {canDelete && (
                        <button
                          type="button"
                          className="m3-btn m3-btn--icon m3-btn--danger"
                          onClick={() => void handleDelete(client)}
                          aria-label={`Eliminar ${client.name}`}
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
        title={editing ? "Editar cliente" : "Registrar cliente"}
        onClose={() => setModalOpen(false)}
      >
        <form className="m3-form" onSubmit={(e) => void handleSubmit(e)}>
          <div className="m3-field">
            <label className="m3-field__label" htmlFor="client-name">
              Nombre o Razón Social *
            </label>
            <input
              id="client-name"
              className="m3-field__control"
              required
              minLength={2}
              maxLength={120}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="m3-form__row">
            <div className="m3-field">
              <label className="m3-field__label" htmlFor="client-email">
                Correo electrónico *
              </label>
              <input
                id="client-email"
                type="email"
                className="m3-field__control"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="m3-field">
              <label className="m3-field__label" htmlFor="client-phone">
                Teléfono *
              </label>
              <input
                id="client-phone"
                className="m3-field__control"
                required
                minLength={7}
                maxLength={30}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="m3-form__row">
            <div className="m3-field">
              <label className="m3-field__label" htmlFor="client-type">
                Tipo de cliente
              </label>
              <select
                id="client-type"
                className="m3-field__control"
                value={form.client_type}
                onChange={(e) =>
                  setForm({ ...form, client_type: e.target.value as ClientType })
                }
              >
                <option value="PERSONA">PERSONA</option>
                <option value="EMPRESA">EMPRESA</option>
              </select>
            </div>

            <div className="m3-field">
              <label className="m3-field__label" htmlFor="client-address">
                Dirección
              </label>
              <input
                id="client-address"
                className="m3-field__control"
                maxLength={255}
                value={form.address ?? ""}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </div>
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
