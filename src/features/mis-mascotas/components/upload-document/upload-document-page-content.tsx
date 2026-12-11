"use client";

import Link from "next/link";

import {Card, CardContent, CardHeader} from "@/shared/components/card/card";
import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";
import {ROUTES} from "@/shared/lib/route";

import {UploadDocumentForm} from "./upload-document-form";

export const UploadDocumentPageContent = ({petId}: {petId: number}) => {
  return (
    <Card className="mt-6 mb-8 border border-tertiary-800 p-4">
      <CardHeader className="flex flex-col gap-1 px-0 pt-2 pb-4">
        <Heading variant="subtitle.3">Subir estudio o certificado</Heading>
        <Text className="text-tertiary-500" variant="body.1">
          Completá los datos y adjuntá el archivo para guardarlo en la ficha.
        </Text>
        <Link className="text-primary-300" href={ROUTES.libreta(petId)}>
          Volver a la mascota
        </Link>
      </CardHeader>
      <CardContent className="px-0">
        <UploadDocumentForm petId={petId} />
      </CardContent>
    </Card>
  );
};
