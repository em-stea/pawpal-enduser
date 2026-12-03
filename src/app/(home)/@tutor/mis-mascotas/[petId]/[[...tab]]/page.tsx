import {notFound, redirect} from "next/navigation";

import {HeaderSection} from "@/features/mis-mascotas/components/header-section/header-section";
import {PetsSection} from "@/features/mis-mascotas/components/pets-section/pets-section";
import {Container} from "@/shared/components/container/container";
import {PETS_DATA} from "@/shared/data/pets.data";
import {ROUTES} from "@/shared/lib/route";

export default async function MisMascotasPetPage({
  params,
}: {
  params: Promise<{petId: string; tab?: string[]}>;
}) {
  const {petId, tab} = await params;
  const pet = PETS_DATA.find((item) => item.id === Number(petId));

  if (!pet) {
    notFound();
  }

  const tabSegment = tab?.[0];

  if (tabSegment === "libreta" || (tabSegment && tabSegment !== "vacunas")) {
    redirect(ROUTES.libreta(pet.id));
  }

  return (
    <>
      <Container>
        <HeaderSection />
      </Container>

      <PetsSection pets={PETS_DATA} />
    </>
  );
}
