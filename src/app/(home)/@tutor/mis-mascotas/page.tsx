import {redirect} from "next/navigation";

import {PETS_DATA} from "@/shared/data/pets.data";
import {ROUTES} from "@/shared/lib/route";

export default function MisMascotasPage() {
  const firstPet = PETS_DATA[0];

  redirect(ROUTES.libreta(firstPet.id));
}
