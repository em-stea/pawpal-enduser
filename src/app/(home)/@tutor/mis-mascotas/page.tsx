import {HeaderSection} from "@/features/mis-mascotas/components/header-section/header-section";
import {PetsSection} from "@/features/mis-mascotas/components/pets-section/pets-section";
import {Container} from "@/shared/components/container/container";
import {PETS_DATA} from "@/shared/data/pets.data";

export default function MisMascotasPage() {
  return (
    <>
      <Container>
        <HeaderSection />
      </Container>

      <PetsSection pets={PETS_DATA} />
    </>
  );
}
