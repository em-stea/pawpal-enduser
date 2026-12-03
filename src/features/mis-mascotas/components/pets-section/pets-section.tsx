"use client";

import {useParams, usePathname, useRouter} from "next/navigation";

import {Container} from "@/shared/components/container/container";
import {ROUTES} from "@/shared/lib/route";

import {HealthCard} from "../cards/health-card";
import {MyPetsCarousel} from "../carousel/my-pets.carousel";
import {PetDetail} from "../pet-detail/pet-detail";

import {Pet} from "@/shared/types/pet.types";

export const PetsSection = ({pets}: {pets: Pet[]}) => {
  const params = useParams<{petId: string}>();
  const pathname = usePathname();
  const router = useRouter();

  const selectedPetId = Number(params.petId);
  const selectedPet = pets.find((pet) => pet.id === selectedPetId);
  const tab = pathname.endsWith("/historial") ? "historial" : "libreta";

  const handleSelectPet = (petId: Pet["id"]) => {
    router.push(tab === "historial" ? ROUTES.historial(petId) : ROUTES.libreta(petId));
  };

  return (
    <section className="flex flex-col gap-4">
      <MyPetsCarousel pets={pets} selectedPetId={selectedPetId} onSelectPet={handleSelectPet} />

      {selectedPet && (
        <Container>
          <PetDetail pet={selectedPet} />
          <HealthCard petId={selectedPet.id} />
        </Container>
      )}
    </section>
  );
};
