import {Activity, FaceSlightlySmiling, LucideIcon, Mars, Venus} from "lucide-react";

import {Badge} from "@/shared/components/badge/badge";
import {Card, CardHeader} from "@/shared/components/card/card";
import {Heading} from "@/shared/components/heading/heading";
import {PetAvatar} from "@/shared/components/pet-avatar/pet-avatar";
import {Text} from "@/shared/components/text/text";
import {healthTag} from "@/shared/data/health-tag.data";

import {InfoTile} from "./info-tile";

import {Pet, PetGender} from "@/shared/types/pet.types";

const GENDER_ICON: Record<PetGender, LucideIcon> = {
  Hembra: Venus,
  Macho: Mars,
};

export const PetDetail = ({pet}: {pet: Pet}) => {
  const {name, breed, age, image, healthState, weight, gender, personality, temperament} = pet;

  const {label, icon: Icon, badgeColor} = healthTag[healthState];

  const genderIcon = GENDER_ICON[gender];

  return (
    <Card variant="mediaSummary">
      <CardHeader>
        <Badge className="absolute top-3 left-3 z-1 bg-tertiary-950/80" color={badgeColor}>
          <Icon className="size-4" /> {label}
        </Badge>

        <div className="relative h-full w-full overflow-hidden rounded-md">
          <PetAvatar isFullSize image={image} name={name} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/0"
          />
        </div>

        <div className="absolute bottom-3 left-4 flex flex-col gap-1">
          <Heading variant="subtitle.2">{name}</Heading>
          <div className="flex items-center gap-2.5 text-tertiary-500">
            <Text>{breed}</Text>
            <div className="h-1.5 w-1.5 rounded-full bg-tertiary-500" />
            <Text>
              {age} {age > 1 ? "años" : "año"}
            </Text>
          </div>
        </div>
        <div className="absolute right-3 bottom-3 flex flex-col items-center rounded-lg bg-tertiary-950/80 p-4">
          <Text variant="caption.2"> PESO ACT.</Text>
          <Text className="text-secondary-500">
            <span className="text-8 font-bold">{weight}</span> kg
          </Text>
        </div>
      </CardHeader>

      <div className="grid grid-cols-3 gap-3 pb-4">
        <InfoTile
          icon={genderIcon}
          iconClassName="bg-secondary-950 text-secondary-500"
          label="Gender"
          value={gender}
        />
        <InfoTile icon={FaceSlightlySmiling} label="Personality" value={personality} />
        <InfoTile icon={Activity} label="Temperament" value={temperament} />
      </div>
    </Card>
  );
};
