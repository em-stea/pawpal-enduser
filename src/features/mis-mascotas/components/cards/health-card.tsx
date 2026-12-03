"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";

import {Card, CardContent, CardHeader} from "@/shared/components/card/card";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/shared/components/tabs/tabs";
import {ROUTES} from "@/shared/lib/route";

import {Pet} from "@/shared/types/pet.types";

export const HealthCard = ({petId}: {petId: Pet["id"]}) => {
  const pathname = usePathname();
  const value = pathname.endsWith("/vacunas") ? "vacunas" : "libreta";

  return (
    <Card>
      <CardHeader>Libreta Sanitaria y Vacunas</CardHeader>
      <CardContent>
        <Tabs value={value}>
          <TabsList>
            <TabsTrigger
              className="data-active:text-secondary-500"
              nativeButton={false}
              render={<Link href={ROUTES.libreta(petId)} />}
              value="libreta"
            >
              Libreta
            </TabsTrigger>
            <TabsTrigger
              className="data-active:text-secondary-500"
              nativeButton={false}
              render={<Link href={ROUTES.vacunas(petId)} />}
              value="vacunas"
            >
              Vacunas
            </TabsTrigger>
          </TabsList>

          <TabsContent className="min-h-50rem border border-red-500" value="libreta">
            Contenido de la libreta sanitaria
          </TabsContent>
          <TabsContent className="min-h-50rem border border-red-500" value="vacunas">
            Contenido de vacunas
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
