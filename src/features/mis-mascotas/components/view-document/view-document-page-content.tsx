import {ArrowLeft} from "lucide-react";
import Link from "next/link";

import {Button} from "@/shared/components/button/button";
import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";
import {ROUTES} from "@/shared/lib/route";
import {Pet} from "@/shared/types/pet.types";

import {PetDocument} from "../../data/documents.data";

export const ViewDocumentPageContent = ({
  document,
  petId,
}: {
  document: PetDocument;
  petId: Pet["id"];
}) => {
  const {title, date, size, source, url} = document;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-tertiary-850">
      <header className="flex shrink-0 items-center gap-3 border-b border-tertiary-800 px-4 py-3">
        <Button
          asChild
          className="size-9 shrink-0 bg-tertiary-900 text-primary-300"
          size="sm"
          variant="icon"
        >
          <Link aria-label="Volver" href={ROUTES.libreta(petId)}>
            <ArrowLeft className="size-4.5" />
          </Link>
        </Button>

        <div className="min-w-0 flex-1">
          <Heading className="truncate" variant="subtitle.3">
            {title}
          </Heading>
          <Text className="truncate text-tertiary-500" variant="body.1">
            {date} • {size} • {source}
          </Text>
        </div>
      </header>

      <div className="relative min-h-0 flex-1 bg-tertiary-900">
        <iframe className="absolute inset-0 size-full border-0" src={url} title={title} />
      </div>
    </div>
  );
};
