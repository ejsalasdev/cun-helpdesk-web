import { requestJson } from "./http";
import type {
  AuthUser,
  Client,
  ClientPayload,
  Equipment,
  EquipmentCategory,
  EquipmentPayload,
  HealthStatus,
  Ticket,
  TicketCreatePayload,
  TicketPriority,
  TicketStatus,
  TicketUpdatePayload,
  TokenResponse,
} from "../types/domain";

export const helpdeskApi = {
  getHealth: (): Promise<HealthStatus> => requestJson<HealthStatus>("/health"),

  login: (email: string, password: string): Promise<TokenResponse> => {
    const body = new URLSearchParams({ username: email, password });
    return requestJson<TokenResponse>("/auth/login", {
      method: "POST",
      body,
    });
  },
  getMe: (): Promise<AuthUser> => requestJson<AuthUser>("/auth/me"),
  changePassword: (
    current_password: string,
    new_password: string,
  ): Promise<AuthUser> =>
    requestJson<AuthUser>("/auth/change-password", {
      method: "POST",
      body: JSON.stringify({ current_password, new_password }),
    }),

  listClients: (): Promise<Client[]> => requestJson<Client[]>("/clients"),
  createClient: (payload: ClientPayload): Promise<Client> =>
    requestJson<Client>("/clients", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateClient: (
    id: number,
    payload: Partial<ClientPayload>,
  ): Promise<Client> =>
    requestJson<Client>(`/clients/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  deleteClient: (id: number): Promise<void> =>
    requestJson<void>(`/clients/${id}`, { method: "DELETE" }),

  listEquipments: (filters?: {
    category?: EquipmentCategory | "";
    client_id?: number;
  }): Promise<Equipment[]> => {
    const params = new URLSearchParams();
    if (filters?.category) params.set("category", filters.category);
    if (filters?.client_id) params.set("client_id", String(filters.client_id));
    const query = params.toString();
    return requestJson<Equipment[]>(`/equipments${query ? `?${query}` : ""}`);
  },
  createEquipment: (payload: EquipmentPayload): Promise<Equipment> =>
    requestJson<Equipment>("/equipments", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateEquipment: (
    id: number,
    payload: Partial<EquipmentPayload>,
  ): Promise<Equipment> =>
    requestJson<Equipment>(`/equipments/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  deleteEquipment: (id: number): Promise<void> =>
    requestJson<void>(`/equipments/${id}`, { method: "DELETE" }),

  listTickets: (filters?: {
    status?: TicketStatus | "";
    priority?: TicketPriority | "";
  }): Promise<Ticket[]> => {
    const params = new URLSearchParams();
    if (filters?.status) params.set("status", filters.status);
    if (filters?.priority) params.set("priority", filters.priority);
    const query = params.toString();
    return requestJson<Ticket[]>(`/tickets${query ? `?${query}` : ""}`);
  },
  createTicket: (payload: TicketCreatePayload): Promise<Ticket> =>
    requestJson<Ticket>("/tickets", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateTicket: (id: number, payload: TicketUpdatePayload): Promise<Ticket> =>
    requestJson<Ticket>(`/tickets/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  deleteTicket: (id: number): Promise<void> =>
    requestJson<void>(`/tickets/${id}`, { method: "DELETE" }),
};
