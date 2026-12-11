import {z} from "zod";

export const DOCUMENT_CATEGORIES = [
  {value: "estudio", label: "Estudio"},
  {value: "certificado", label: "Certificado"},
  {value: "analisis", label: "Análisis"},
  {value: "ecografia", label: "Ecografía"},
  {value: "radiografia", label: "Radiografía"},
  {value: "otro", label: "Otro"},
] as const;

export const DOCUMENT_CATEGORY_VALUES = [
  "estudio",
  "certificado",
  "analisis",
  "ecografia",
  "radiografia",
  "otro",
] as const;

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;
const ACCEPTED_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"] as const;

function isValidIsoDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function todayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${String(year)}-${month}-${day}`;
}

export const uploadDocumentSchema = z.object({
  petId: z.number().int().positive("La mascota es requerida."),
  title: z
    .string()
    .trim()
    .min(3, "El título debe tener al menos 3 caracteres.")
    .max(80, "El título debe tener como máximo 80 caracteres."),
  category: z.enum(DOCUMENT_CATEGORY_VALUES, {
    error: "Seleccioná un tipo de documento.",
  }),
  studyDate: z
    .string()
    .min(1, "Ingresá la fecha del estudio.")
    .refine(isValidIsoDate, "Ingresá una fecha válida.")
    .refine((value) => value <= todayIsoDate(), "La fecha no puede ser futura."),
  source: z
    .string()
    .trim()
    .min(2, "Indicá la clínica, laboratorio o profesional.")
    .max(60, "El origen debe tener como máximo 60 caracteres."),
  notes: z
    .string()
    .trim()
    .max(300, "Las notas pueden tener como máximo 300 caracteres.")
    .optional(),
  file: z
    .file("Seleccioná un archivo.")
    .min(1, "El archivo está vacío.")
    .max(MAX_FILE_SIZE_BYTES, "El archivo no puede superar 10 MB.")
    .mime([...ACCEPTED_FILE_TYPES], "Solo se permiten PDF, JPG, PNG o WEBP."),
});

export type UploadDocumentFormValues = z.input<typeof uploadDocumentSchema>;

export type UploadDocumentValues = z.output<typeof uploadDocumentSchema>;
