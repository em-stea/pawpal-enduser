import {Download, Eye, FileText} from "lucide-react";

import {Button} from "@/shared/components/button/button";
import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";

import {PetDocument} from "../../data/documents.data";

export const DocumentItem = ({document}: {document: PetDocument}) => {
  const {title, date, size, source} = document;

  return (
    <div className="flex items-center gap-3 rounded-lg bg-tertiary-900 p-3.5">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-tertiary-850">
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

      <div className="flex shrink-0 items-center gap-2">
        <Button
          aria-label={`Descargar ${title}`}
          className="size-9 bg-tertiary-850 text-primary-300"
          size="sm"
          type="button"
          variant="icon"
        >
          <Download className="size-4.5" />
        </Button>
        <Button
          aria-label={`Ver ${title}`}
          className="size-9 bg-tertiary-850 text-primary-300"
          size="sm"
          type="button"
          variant="icon"
        >
          <Eye className="size-4.5" />
        </Button>
      </div>
    </div>
  );
};
