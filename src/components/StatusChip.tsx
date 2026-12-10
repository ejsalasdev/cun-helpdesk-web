import type { TicketPriority, TicketStatus } from "../types/domain";
import {
  TICKET_PRIORITY_LABELS,
  TICKET_STATUS_LABELS,
} from "../utils/labels";

const STATUS_TONE: Record<TicketStatus, string> = {
  ABIERTO: "info",
  EN_PROGRESO: "progress",
  ESPERANDO_REPUESTO: "warning",
  RESUELTO: "success",
  CERRADO: "neutral",
};

const PRIORITY_TONE: Record<TicketPriority, string> = {
  BAJA: "neutral",
  MEDIA: "info",
  ALTA: "warning",
  CRITICA: "error",
};

export function TicketStatusChip({ status }: { status: TicketStatus }) {
  return (
    <span className={`m3-chip m3-chip--${STATUS_TONE[status]}`}>
      {TICKET_STATUS_LABELS[status]}
    </span>
  );
}

export function TicketPriorityChip({ priority }: { priority: TicketPriority }) {
  return (
    <span className={`m3-chip m3-chip--${PRIORITY_TONE[priority]}`}>
      {TICKET_PRIORITY_LABELS[priority]}
    </span>
  );
}
