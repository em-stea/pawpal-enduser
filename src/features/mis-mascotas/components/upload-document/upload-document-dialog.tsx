"use client";

import {
  Dialog,
  DialogBody,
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
      <DialogContent variant="scrollable">
        <DialogHeader>
          <DialogTitle className={headingVariants({variant: "subtitle.3"})}>
            Subir estudio o certificado
          </DialogTitle>
          <DialogDescription>
            Completá los datos y adjuntá el archivo para guardarlo en la ficha.
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <UploadDocumentForm petId={petId} />
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
};
