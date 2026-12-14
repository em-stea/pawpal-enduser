import {Suspense} from "react";
import {notFound} from "next/navigation";

import {HeaderSection} from "@/features/mis-mascotas/components/header-section/header-section";
import {PetsSection} from "@/features/mis-mascotas/components/pets-section/pets-section";
import {Container} from "@/shared/components/container/container";
import {PETS_DATA} from "@/shared/data/pets.data";

export function generateStaticParams() {
  return PETS_DATA.map((pet) => ({petId: String(pet.id)}));
}

async function EnsurePetExists({params}: {params: Promise<{petId: string}>}) {
  const {petId} = await params;
  const pet = PETS_DATA.find((item) => item.id === Number(petId));

  if (!pet) {
    notFound();
  }

  return null;
}

export default function MisMascotasPetLayout({
  children,
  dialog,
  params,
}: {
  children: React.ReactNode;
  dialog: React.ReactNode;
  params: Promise<{petId: string}>;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <EnsurePetExists params={params} />
      </Suspense>

      <Container>
        <HeaderSection />
      </Container>

      <Suspense fallback={null}>
        <PetsSection pets={PETS_DATA} />
      </Suspense>
      {children}
      {dialog}
    </>
  );
}
