export type UserRole = "ADMIN" | "TECNICO";

export interface AuthUser {
  id: number;
  full_name: string;
  email: string;
  role: UserRole;
  is_active: boolean;
  must_change_password: boolean;
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: AuthUser;
}

export type ClientType = "PERSONA" | "EMPRESA";

export type EquipmentCategory =
  | "COMPUTADOR"
  | "PORTATIL"
  | "IMPRESORA"
  | "RED"
  | "OTRO";

export type TicketStatus =
  | "ABIERTO"
  | "EN_PROGRESO"
  | "ESPERANDO_REPUESTO"
  | "RESUELTO"
  | "CERRADO";

export type TicketPriority = "BAJA" | "MEDIA" | "ALTA" | "CRITICA";

export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  client_type: ClientType;
  address: string | null;
  created_at: string;
}

export interface ClientPayload {
  name: string;
  email: string;
  phone: string;
  client_type: ClientType;
  address?: string | null;
}

export interface Equipment {
  id: number;
  client_id: number;
  category: EquipmentCategory;
  brand: string;
  model: string;
  serial_number: string;
  notes: string | null;
  created_at: string;
}

export interface EquipmentPayload {
  client_id: number;
  category: EquipmentCategory;
  brand: string;
  model: string;
  serial_number: string;
  notes?: string | null;
}

export interface Ticket {
  id: number;
  equipment_id: number;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  assigned_technician: string | null;
  diagnosis: string | null;
  estimated_cost: string | null;
  created_at: string;
  updated_at: string;
}

export interface TicketCreatePayload {
  equipment_id: number;
  title: string;
  description: string;
  priority: TicketPriority;
  assigned_technician?: string | null;
  diagnosis?: string | null;
  estimated_cost?: number | null;
}

export interface TicketUpdatePayload extends Partial<TicketCreatePayload> {
  status?: TicketStatus;
}

export interface HealthStatus {
  status: string;
  database: string;
  environment: string;
}
