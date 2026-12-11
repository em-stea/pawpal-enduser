"use client";

import {CloudUpload} from "lucide-react";

import {Button} from "@/shared/components/button/button";
import {DatePickerField} from "@/shared/components/form/date-picker-field.form";
import {FileField} from "@/shared/components/form/file-field.form";
import {Form} from "@/shared/components/form/form";
import {InputField} from "@/shared/components/form/input-field.form";
import {TextareaField} from "@/shared/components/form/textarea-field.form";
import {SelectField} from "@/shared/components/select/select.variants";

import {useUploadDocument} from "../../hooks/use-upload-document";
import {DOCUMENT_CATEGORIES} from "../../schemas/upload-document-schema";

export const UploadDocumentForm = ({petId}: {petId: number}) => {
  const {form, isPending, onSubmit, handleClose} = useUploadDocument({petId});

  return (
    <Form form={form} onSubmit={onSubmit}>
      <InputField label="Título" name="title" placeholder="Ej. Ecografía abdominal" />

      <SelectField
        label="Tipo"
        name="category"
        options={[...DOCUMENT_CATEGORIES]}
        placeholder="Seleccioná el tipo"
      />

      <DatePickerField
        disableFuture
        label="Fecha del estudio"
        name="studyDate"
        placeholder="DD/MM/AAAA"
      />

      <InputField label="Origen" name="source" placeholder="Clínica, laboratorio o profesional" />

      <FileField
        accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
        description="PDF, JPG, PNG o WEBP. Hasta 10 MB."
        label="Archivo"
        name="file"
      />
      <TextareaField
        className="min-h-24 rounded-md border-tertiary-500 px-4 py-3 placeholder:text-tertiary-500"
        label="Notas (opcional)"
        name="notes"
        placeholder="Indicaciones, profesional o cualquier detalle útil"
      />

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <Button
          disabled={isPending}
          size="fullWidth"
          type="button"
          variant="secondary"
          onClick={handleClose}
        >
          Cancelar
        </Button>
        <Button loading={isPending} size="fullWidth" type="submit" variant="primary">
          <CloudUpload className="mr-2 size-5" />
          Subir documento
        </Button>
      </div>
    </Form>
  );
};
