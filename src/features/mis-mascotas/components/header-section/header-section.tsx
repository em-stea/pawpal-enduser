"use client";

import {Plus} from "lucide-react";
import Link from "next/link";

import {Button} from "@/shared/components/button/button";
import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";
import {ROUTES} from "@/shared/lib/route";

export const HeaderSection = () => {
  return (
    <div className="flex items-center justify-between gap-2 pb-4">
      <div>
        <Heading variant="title.2">Mis Mascotas</Heading>
        <Text className="text-tertiary-400">2 perfiles vinculados</Text>
      </div>

      <Button asChild className="gap-1" variant="primary">
        <Link href={ROUTES.nuevaMascota}>
          <Plus size={17} strokeWidth={3} /> Nueva
        </Link>
      </Button>
    </div>
  );
};
