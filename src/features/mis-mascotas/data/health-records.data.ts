import {Pet} from "@/shared/types/pet.types";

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

export interface PetHealthRecords {
  currentCycle: HealthRecord[];
  previousHistory: HealthRecord[];
}

const HEALTH_RECORDS_BY_PET: Record<Pet["id"], PetHealthRecords> = {
  1: {
    currentCycle: [
      {
        id: "menta-antirrabica",
        title: "Antirrábica Anual",
        status: "Vigente",
        description: "Lote: Defensor 3 • Dr. Arismendi",
        date: "Hasta Nov 2026",
        tone: "success",
      },
      {
        id: "menta-triple-felina",
        title: "Triple Felina (VRP)",
        status: "Aplicada",
        description: "Refuerzo anual aplicado",
        date: "14 Oct 2025",
        tone: "success",
      },
      {
        id: "menta-pipeta",
        title: "Pipeta / Revolution Plus",
        status: "En 12 días",
        description: "Antiparasitario interno y externo",
        detail: "Dosis 5–10kg",
        tone: "upcoming",
      },
    ],
    previousHistory: [
      {
        id: "menta-antirrabica-2024",
        title: "Antirrábica Anual",
        status: "Completada",
        description: "Lote: Defensor 3 • Dra. López",
        date: "Nov 2024",
        tone: "neutral",
      },
      {
        id: "menta-triple-2024",
        title: "Triple Felina (VRP)",
        status: "Completada",
        description: "Refuerzo anual aplicado",
        date: "12 Oct 2024",
        tone: "neutral",
      },
      {
        id: "menta-leucemia-2024",
        title: "Leucemia Felina (FeLV)",
        status: "Completada",
        description: "Vacuna subcutánea • Clínica Norte",
        date: "03 Ago 2024",
        tone: "neutral",
      },
      {
        id: "menta-desparasitacion-2024",
        title: "Desparasitación interna",
        status: "Completada",
        description: "Milbemax • Dr. Arismendi",
        date: "22 Jun 2024",
        tone: "neutral",
      },
    ],
  },
  2: {
    currentCycle: [
      {
        id: "limon-triple-felina",
        title: "Triple Felina (VRP)",
        status: "Pendiente",
        description: "Primera dosis del esquema",
        detail: "Turno reservado • Dra. López",
        date: "En 5 días",
        tone: "upcoming",
      },
      {
        id: "limon-antirrabica",
        title: "Antirrábica",
        status: "Programada",
        description: "Primera aplicación anual",
        date: "Dic 2025",
        tone: "upcoming",
      },
      {
        id: "limon-desparasitacion",
        title: "Desparasitación interna",
        status: "Aplicada",
        description: "Drontal Cat • Dr. Arismendi",
        date: "28 Oct 2025",
        tone: "success",
      },
    ],
    previousHistory: [
      {
        id: "limon-kitten-1",
        title: "Triple Felina — 1.ª dosis",
        status: "Completada",
        description: "Inicio de esquema • Clínica Norte",
        date: "15 Sep 2025",
        tone: "neutral",
      },
      {
        id: "limon-desparasitacion-sep",
        title: "Desparasitación interna",
        status: "Completada",
        description: "Milbemax • Dra. López",
        date: "02 Sep 2025",
        tone: "neutral",
      },
      {
        id: "limon-control-crecimiento",
        title: "Control de crecimiento",
        status: "Completada",
        description: "Peso y desarrollo • Dr. Arismendi",
        date: "18 Ago 2025",
        tone: "neutral",
      },
    ],
  },
};

export const getHealthRecordsByPetId = (petId: Pet["id"]): PetHealthRecords =>
  HEALTH_RECORDS_BY_PET[petId] ?? {currentCycle: [], previousHistory: []};
