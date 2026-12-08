export interface PetDocument {
  id: string;
  title: string;
  date: string;
  size: string;
  source: string;
}

export const PET_DOCUMENTS: PetDocument[] = [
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
];
