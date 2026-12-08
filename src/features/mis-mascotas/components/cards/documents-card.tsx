"use client";

import {CloudUpload, Folder} from "lucide-react";

import {Button} from "@/shared/components/button/button";
import {Card, CardContent, CardFooter, CardHeader} from "@/shared/components/card/card";
import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";

import {PET_DOCUMENTS} from "../../data/documents.data";

import {DocumentItem} from "./document-item";

export const DocumentsCard = () => {
  const fileCount = PET_DOCUMENTS.length;
  const filesLabel = fileCount === 1 ? "1 archivo" : `${fileCount} archivos`;

  return (
    <Card className="mt-6 border border-tertiary-800 p-4">
      <CardHeader className="flex flex-row items-center justify-between gap-3 px-0 pt-2 pb-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <Folder className="size-5 shrink-0 text-primary-300" />
          <Heading variant="subtitle.3">Documentos y Estudios</Heading>
        </div>
        <Text className="shrink-0 text-tertiary-500" variant="caption.1">
          {filesLabel}
        </Text>
      </CardHeader>

      <CardContent className="mb-4 flex flex-col gap-2.5 px-0">
        {PET_DOCUMENTS.map((document) => (
          <DocumentItem key={document.id} document={document} />
        ))}
      </CardContent>

      <CardFooter className="px-0">
        <Button className="gap-2.5 text-primary-300" size="fullWidth" type="button" variant="ghost">
          <CloudUpload className="size-5" />
          Subir nuevo estudio o certificado
        </Button>
      </CardFooter>
    </Card>
  );
};
