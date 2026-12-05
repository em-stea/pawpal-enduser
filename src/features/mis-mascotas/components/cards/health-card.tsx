"use client";

import {History} from "lucide-react";
import Link from "next/link";
import {usePathname} from "next/navigation";

import {Badge} from "@/shared/components/badge/badge";
import {Button} from "@/shared/components/button/button";
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from "@/shared/components/card/card";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/shared/components/tabs/tabs";
import {ROUTES} from "@/shared/lib/route";
import {Pet} from "@/shared/types/pet.types";

import {CURRENT_CYCLE_RECORDS, PREVIOUS_HISTORY_RECORDS} from "../../data/health-records.data";

import {HealthRecordItem} from "./health-record-item";

export const HealthCard = ({petId}: {petId: Pet["id"]}) => {
  const pathname = usePathname();
  const value = pathname.endsWith("/historial") ? "historial" : "libreta";
  const currentYear = new Date().getFullYear();

  return (
    <Card variant="treatmentCard">
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle>Libreta Sanitaria & Vacunas</CardTitle>
        </div>
        <Badge color="secondaryMuted">Plan al día</Badge>
      </CardHeader>

      <CardContent className="mt-4 mb-4 flex flex-col gap-4 px-0">
        <Tabs value={value}>
          <TabsList>
            <TabsTrigger
              className="data-active:text-secondary-500"
              nativeButton={false}
              render={<Link href={ROUTES.libreta(petId)} scroll={false} />}
              value="libreta"
            >
              Ciclo {currentYear} (Vigente)
            </TabsTrigger>
            <TabsTrigger
              className="data-active:text-secondary-500"
              nativeButton={false}
              render={<Link href={ROUTES.historial(petId)} scroll={false} />}
              value="historial"
            >
              Historial Previo
            </TabsTrigger>
          </TabsList>

          <TabsContent className="flex flex-col gap-2.5 py-4" value="libreta">
            {CURRENT_CYCLE_RECORDS.map((record) => (
              <HealthRecordItem key={record.id} record={record} />
            ))}
          </TabsContent>

          <TabsContent className="flex flex-col gap-2.5 py-4" value="historial">
            {PREVIOUS_HISTORY_RECORDS.map((record) => (
              <HealthRecordItem key={record.id} record={record} />
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>

      {value === "libreta" ? (
        <CardFooter>
          <Button asChild className="gap-2.5" size="fullWidth" variant="ghost">
            <Link href={ROUTES.historial(petId)} scroll={false}>
              <History className="size-4" />
              Ver historial completo y vacunas previas
            </Link>
          </Button>
        </CardFooter>
      ) : null}
    </Card>
  );
};
