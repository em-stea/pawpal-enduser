"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/dialog/dialog";
import {headingVariants} from "@/shared/components/heading/heading.styles";

import {PetDocument} from "../../data/documents.data";

export const ViewDocumentDialog = ({document}: {document: PetDocument}) => {
  const {title, date, size, source, url} = document;

  return (
    <Dialog modal="trap-focus">
      <DialogContent
        className="inset-0 flex h-dvh max-h-none w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none border-0 p-0 sm:max-w-none"
        variant="scrollable"
      >
        <DialogHeader className="shrink-0 border-b border-tertiary-800 px-4 py-4 pr-14">
          <DialogTitle className={headingVariants({variant: "subtitle.3"})}>{title}</DialogTitle>
          <DialogDescription>
            {date} • {size} • {source}
          </DialogDescription>
        </DialogHeader>

        <div className="relative min-h-0 flex-1 bg-tertiary-900">
          <iframe className="absolute inset-0 size-full border-0" src={url} title={title} />
        </div>
      </DialogContent>
    </Dialog>
  );
};
