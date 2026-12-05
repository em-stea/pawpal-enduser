export type HealthRecordTone = "success" | "upcoming" | "neutral";

export interface HealthRecord {
  id: string;
  title: string;
  status: string;
  description: string;
  detail?: string;
  date?: string;
  tone: HealthRecordTone;
}

export const CURRENT_CYCLE_RECORDS: HealthRecord[] = [
  {
    id: "antirrabica-anual",
    title: "Antirrábica Anual",
    status: "Vigente",
    description: "Lote: Defensor 3 • Dr. Arismendi",
    date: "Hasta Nov 2026",
    tone: "success",
  },
  {
    id: "sextuple-canina",
    title: "Séxtuple Canina (DHPPiL)",
    status: "Aplicada",
    description: "Refuerzo anual aplicado",
    date: "14 Oct 2025",
    tone: "success",
  },
  {
    id: "pipeta-nexgard",
    title: "Pipeta / NexGard Spectra",
    status: "En 12 días",
    description: "Antiparasitario interno y externo",
    detail: "Dosis 30–60kg",
    tone: "upcoming",
  },
];

export const PREVIOUS_HISTORY_RECORDS: HealthRecord[] = [
  {
    id: "antirrabica-2024",
    title: "Antirrábica Anual",
    status: "Completada",
    description: "Lote: Defensor 3 • Dra. López",
    date: "Nov 2024",
    tone: "neutral",
  },
  {
    id: "sextuple-2024",
    title: "Séxtuple Canina (DHPPiL)",
    status: "Completada",
    description: "Refuerzo anual aplicado",
    date: "12 Oct 2024",
    tone: "neutral",
  },
  {
    id: "bordetella-2024",
    title: "Bordetella (Tos de las perreras)",
    status: "Completada",
    description: "Vacuna intranasal • Clínica Norte",
    date: "03 Ago 2024",
    tone: "neutral",
  },
  {
    id: "desparasitacion-2024",
    title: "Desparasitación interna",
    status: "Completada",
    description: "Drontal Plus • Dr. Arismendi",
    date: "22 Jun 2024",
    tone: "neutral",
  },
];
