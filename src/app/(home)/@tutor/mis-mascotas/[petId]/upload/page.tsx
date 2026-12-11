import {notFound} from "next/navigation";

import {UploadDocumentPageContent} from "@/features/mis-mascotas/components/upload-document/upload-document-page-content";
import {Container} from "@/shared/components/container/container";
import {PETS_DATA} from "@/shared/data/pets.data";

export default async function UploadDocumentPage({params}: {params: Promise<{petId: string}>}) {
  const {petId} = await params;
  const pet = PETS_DATA.find((item) => item.id === Number(petId));

  if (!pet) {
    notFound();
  }

  return (
    <Container>
      <UploadDocumentPageContent petId={pet.id} />
    </Container>
  );
}
