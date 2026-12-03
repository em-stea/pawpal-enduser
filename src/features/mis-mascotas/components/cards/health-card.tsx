"use client";

import dayjs from "dayjs";
import Link from "next/link";
import {usePathname} from "next/navigation";

import {Card, CardContent, CardHeader} from "@/shared/components/card/card";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/shared/components/tabs/tabs";
import {ROUTES} from "@/shared/lib/route";

import {Pet} from "@/shared/types/pet.types";

export const HealthCard = ({petId}: {petId: Pet["id"]}) => {
  const pathname = usePathname();
  const value = pathname.endsWith("/historial") ? "historial" : "libreta";
  const currentYear = dayjs().year();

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
              Ciclo {currentYear} (Vigente)
            </TabsTrigger>
            <TabsTrigger
              className="data-active:text-secondary-500"
              nativeButton={false}
              render={<Link href={ROUTES.historial(petId)} />}
              value="historial"
            >
              Historial Previo
            </TabsTrigger>
          </TabsList>

          <TabsContent value="libreta">Contenido de la libreta sanitaria</TabsContent>
          <TabsContent value="historial">Contenido de historial previo</TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
