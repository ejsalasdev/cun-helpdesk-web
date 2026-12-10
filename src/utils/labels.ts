import type {
  ClientType,
  EquipmentCategory,
  TicketPriority,
  TicketStatus,
} from "../types/domain";

export const TICKET_STATUS_LABELS: Record<TicketStatus, string> = {
  ABIERTO: "Abierto",
  EN_PROGRESO: "En progreso",
  ESPERANDO_REPUESTO: "Esperando repuesto",
  RESUELTO: "Resuelto",
  CERRADO: "Cerrado",
};

export const TICKET_PRIORITY_LABELS: Record<TicketPriority, string> = {
  BAJA: "Baja",
  MEDIA: "Media",
  ALTA: "Alta",
  CRITICA: "Crítica",
};

export const EQUIPMENT_CATEGORY_LABELS: Record<EquipmentCategory, string> = {
  COMPUTADOR: "Computador",
  PORTATIL: "Portátil",
  IMPRESORA: "Impresora",
  RED: "Red",
  OTRO: "Otro",
};

export const CLIENT_TYPE_LABELS: Record<ClientType, string> = {
  PERSONA: "Persona",
  EMPRESA: "Empresa",
};

export const TEAM_TECHNICIANS = [
  "John Mateus",
  "Sebastián Mesa",
  "Edgar Salas",
] as const;

export function formatCop(value: string | number | null): string {
  if (value === null || value === "") return "—";
  const numeric = Number(value);
  if (Number.isNaN(numeric)) return "—";
  return `$${Math.round(numeric).toLocaleString("es-CO")}`;
}
