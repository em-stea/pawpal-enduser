"use client";

import {Download, Eye, FileText} from "lucide-react";
import Link from "next/link";

import {Button} from "@/shared/components/button/button";
import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";
import {ROUTES} from "@/shared/lib/route";
import {Pet} from "@/shared/types/pet.types";

import {PetDocument} from "../../data/documents.data";
import {getDocument} from "../../services/get-document";

export const DocumentItem = ({document, petId}: {document: PetDocument; petId: Pet["id"]}) => {
  const {id, title, date, size, source} = document;

  return (
    <div className="flex items-center gap-3 rounded-lg bg-tertiary-900 p-3.5">
      <div className="rounded-md bg-tertiary-850">
        <FileText className="size-5 text-primary-300" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Heading className="truncate" variant="subtitle.4">
          {title}
        </Heading>
        <Text className="truncate text-tertiary-500" variant="body.1">
          {date} • {size} • {source}
        </Text>
      </div>

      <div className="flex items-center gap-2">
        <Button
          aria-label={`Descargar ${title}`}
          className="size-9 bg-tertiary-850 text-primary-300"
          size="sm"
          variant="icon"
          onClick={() => void getDocument(document)}
        >
          <Download className="size-4.5" />
        </Button>

        <Button
          asChild
          className="size-9 bg-tertiary-850 text-primary-300"
          size="sm"
          variant="icon"
        >
          <Link aria-label={`Ver ${title}`} href={ROUTES.viewDocument(petId, id)}>
            <Eye className="size-4.5" />
          </Link>
        </Button>
      </div>
    </div>
  );
};
