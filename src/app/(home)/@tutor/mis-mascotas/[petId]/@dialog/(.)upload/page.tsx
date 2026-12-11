import {notFound} from "next/navigation";

import {UploadDocumentDialog} from "@/features/mis-mascotas/components/upload-document/upload-document-dialog";
import {PETS_DATA} from "@/shared/data/pets.data";

export default async function UploadDocumentModalPage({
  params,
}: {
  params: Promise<{petId: string}>;
}) {
  const {petId} = await params;
  const pet = PETS_DATA.find((item) => item.id === Number(petId));

  if (!pet) {
    notFound();
  }

  return <UploadDocumentDialog petId={pet.id} />;
}
