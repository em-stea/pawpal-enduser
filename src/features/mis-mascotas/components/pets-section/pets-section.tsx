"use client";

import {useState} from "react";

import {Container} from "@/shared/components/container/container";

import {MyPetsCarousel} from "../carousel/my-pets.carousel";
import {PetDetail} from "../pet-detail/pet-detail";
import {HealthCard} from "../cards/health-card";

import {Pet} from "@/shared/types/pet.types";

export const PetsSection = ({pets}: {pets: Pet[]}) => {
  const [selectedPetId, setSelectedPetId] = useState<Pet["id"]>(pets[0]?.id);

  const selectedPet = pets.find((pet) => pet.id === selectedPetId);

  return (
    <section className="flex flex-col gap-4">
      <MyPetsCarousel pets={pets} selectedPetId={selectedPetId} onSelectPet={setSelectedPetId} />

      {selectedPet && (
        <Container>
          <PetDetail pet={selectedPet} />
          <HealthCard />
        </Container>
      )}
    </section>
  );
};
