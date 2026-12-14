import {notFound} from "next/navigation";

import {ViewDocumentPageContent} from "@/features/mis-mascotas/components/view-document/view-document-page-content";
import {getDocumentById} from "@/features/mis-mascotas/data/documents.data";
import {PETS_DATA} from "@/shared/data/pets.data";

export default async function ViewDocumentPage({
  params,
}: {
  params: Promise<{petId: string; documentId: string}>;
}) {
  const {petId, documentId} = await params;
  const pet = PETS_DATA.find((item) => item.id === Number(petId));

  if (!pet) {
    notFound();
  }

  const document = getDocumentById(pet.id, documentId);

  if (!document) {
    notFound();
  }

  return <ViewDocumentPageContent document={document} petId={pet.id} />;
}
