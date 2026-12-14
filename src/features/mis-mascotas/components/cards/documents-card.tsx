"use client";

import {CloudUpload} from "lucide-react";
import Link from "next/link";

import {Button} from "@/shared/components/button/button";
import {Card, CardContent, CardFooter, CardHeader} from "@/shared/components/card/card";
import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";
import {ROUTES} from "@/shared/lib/route";
import {Pet} from "@/shared/types/pet.types";

import {getDocumentsByPetId} from "../../data/documents.data";

import {DocumentItem} from "./document-item";
import {DocumentsEmptyState} from "./documents-empty-state";

export const DocumentsCard = ({petId}: {petId: Pet["id"]}) => {
  const documents = getDocumentsByPetId(petId);
  const fileCount = documents.length;
  const filesLabel = fileCount === 1 ? "1 archivo" : `${String(fileCount)} archivos`;
  const isEmpty = fileCount === 0;

  return (
    <Card className="mt-6 border border-tertiary-800 p-4">
      <CardHeader className="flex flex-row items-center justify-between gap-3 px-0 pt-2 pb-4">
        <Heading variant="subtitle.3">Documentos y Estudios</Heading>
        <Text className="text-tertiary-500" variant="caption.1">
          {filesLabel}
        </Text>
      </CardHeader>

      <CardContent className="mb-4 flex flex-col gap-2.5 px-0">
        {isEmpty ? (
          <DocumentsEmptyState />
        ) : (
          documents.map((document) => (
            <DocumentItem key={document.id} document={document} petId={petId} />
          ))
        )}
      </CardContent>

      <CardFooter className="px-0">
        <Button asChild isHighlight size="fullWidth" variant="ghost">
          <Link href={ROUTES.uploadDocument(petId)} scroll={false}>
            <CloudUpload className="size-5" />
            Subir nuevo estudio o certificado
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
