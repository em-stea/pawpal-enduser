import {Pet} from "@/shared/types/pet.types";

export interface PetDocument {
  id: string;
  title: string;
  date: string;
  size: string;
  source: string;
  url: string;
}

const DOCUMENTS_BY_PET: Record<Pet["id"], PetDocument[]> = {
  1: [
    {
      id: "ecografia-abdominal",
      title: "Ecografía Abdominal Completa.pdf",
      date: "15 Sep 2025",
      size: "2.4 MB",
      source: "Vet Imagen",
      url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
    },
    {
      id: "hemograma-bioquimica",
      title: "Hemograma y Bioquímica.pdf",
      date: "10 Ago 2025",
      size: "840 KB",
      source: "Laboratorio Central",
      url: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
    },
  ],
  2: [],
};

export const getDocumentsByPetId = (petId: Pet["id"]): PetDocument[] =>
  DOCUMENTS_BY_PET[petId] ?? [];

export const getDocumentById = (
  petId: Pet["id"],
  documentId: string,
): PetDocument | undefined => getDocumentsByPetId(petId).find((document) => document.id === documentId);
