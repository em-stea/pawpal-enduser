"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/dialog/dialog";
import {headingVariants} from "@/shared/components/heading/heading.styles";

import {UploadDocumentForm} from "./upload-document-form";

export const UploadDocumentDialog = ({petId}: {petId: number}) => {
  return (
    <Dialog>
      <DialogContent className="flex max-h-[90dvh] flex-col overflow-hidden">
        <DialogHeader className="pr-10">
          <DialogTitle className={headingVariants({variant: "subtitle.3"})}>
            Subir estudio o certificado
          </DialogTitle>
          <DialogDescription>
            Completá los datos y adjuntá el archivo para guardarlo en la ficha.
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-y-auto">
          <UploadDocumentForm petId={petId} />
        </div>
      </DialogContent>
    </Dialog>
  );
};
