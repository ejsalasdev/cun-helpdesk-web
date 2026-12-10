import type { TicketPriority, TicketStatus } from "../types/domain";

const STATUS_META: Record<TicketStatus, { label: string; tone: string }> = {
  ABIERTO: { label: "Abierto", tone: "info" },
  EN_PROGRESO: { label: "En progreso", tone: "warning" },
  ESPERANDO_REPUESTO: { label: "Esp. repuesto", tone: "error" },
  RESUELTO: { label: "Resuelto", tone: "success" },
  CERRADO: { label: "Cerrado", tone: "neutral" },
};

const PRIORITY_META: Record<TicketPriority, { label: string; tone: string }> = {
  BAJA: { label: "Baja", tone: "neutral" },
  MEDIA: { label: "Media", tone: "info" },
  ALTA: { label: "Alta", tone: "warning" },
  CRITICA: { label: "Crítica", tone: "error" },
};

export function TicketStatusChip({ status }: { status: TicketStatus }) {
  const meta = STATUS_META[status];
  return <span className={`m3-chip m3-chip--${meta.tone}`}>{meta.label}</span>;
}

export function TicketPriorityChip({ priority }: { priority: TicketPriority }) {
  const meta = PRIORITY_META[priority];
  return <span className={`m3-chip m3-chip--${meta.tone}`}>{meta.label}</span>;
}
