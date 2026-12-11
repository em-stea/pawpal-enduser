import {notFound} from "next/navigation";

import {HeaderSection} from "@/features/mis-mascotas/components/header-section/header-section";
import {PetsSection} from "@/features/mis-mascotas/components/pets-section/pets-section";
import {Container} from "@/shared/components/container/container";
import {PETS_DATA} from "@/shared/data/pets.data";

export default async function MisMascotasPetLayout({
  children,
  dialog,
  params,
}: {
  children: React.ReactNode;
  dialog: React.ReactNode;
  params: Promise<{petId: string}>;
}) {
  const {petId} = await params;
  const pet = PETS_DATA.find((item) => item.id === Number(petId));

  if (!pet) {
    notFound();
  }

  return (
    <>
      <Container>
        <HeaderSection />
      </Container>

      <PetsSection pets={PETS_DATA} />
      {children}
      {dialog}
    </>
  );
}
