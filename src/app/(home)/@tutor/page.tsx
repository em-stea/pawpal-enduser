import {ActiveTreatmentCard} from "@/features/home/components/card/active-treatment.card";
import {OnCallServiceCard} from "@/features/home/components/card/on-call-service.card";
import {PetsCarousel} from "@/features/home/components/carousel/pets.carousel";
import {QuickActionModule} from "@/features/home/components/quick-action-module/quick-action-module";
import {SHORTCUT_TUTOR_DATA} from "@/features/home/data/shortcut-card-tutor.data";
import {HeaderSection} from "@/features/mis-mascotas/components/header-section/header-section";
import {Container} from "@/shared/components/container/container";
import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";
import {PETS_DATA} from "@/shared/data/pets.data";

const MOCK_NEAREST_CLINIC = {
  placeId: "mock-vet-24h",
  name: "Veterinaria Guardia Palermo",
  address: "Av. Santa Fe 3253, CABA",
  location: {latitude: -34.5875, longitude: -58.4108},
  distanceMeters: 850,
  distanceLabel: "850 m",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&origin=Av.+Santa+Fe+2450,+CABA&destination=-34.5875,-58.4108&travelmode=driving",
};

export default function TutorPage() {
  return (
    <div>
      <HeaderSection subtitle="Tus mascotas y cuidados al día" title="Hola, Juan." />

      <PetsCarousel pets={PETS_DATA} />

      <Container className="flex flex-col gap-10 pt-10">
        <OnCallServiceCard clinic={MOCK_NEAREST_CLINIC} />
        <ActiveTreatmentCard gender="Hembra" petName="Menta" />

        <QuickActionModule data={SHORTCUT_TUTOR_DATA} />
      </Container>
    </div>
  );
}
