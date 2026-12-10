import {Pet} from "@/shared/types/pet.types";

export interface PetDocument {
  id: string;
  title: string;
  date: string;
  size: string;
  source: string;
}

const DOCUMENTS_BY_PET: Record<Pet["id"], PetDocument[]> = {
  1: [
    {
      id: "ecografia-abdominal",
      title: "Ecografía Abdominal Completa.pdf",
      date: "15 Sep 2025",
      size: "2.4 MB",
      source: "Vet Imagen",
    },
    {
      id: "hemograma-bioquimica",
      title: "Hemograma y Bioquímica.pdf",
      date: "10 Ago 2025",
      size: "840 KB",
      source: "Laboratorio Central",
    },
  ],
  2: [],
};

export const getDocumentsByPetId = (petId: Pet["id"]): PetDocument[] =>
  DOCUMENTS_BY_PET[petId] ?? [];
