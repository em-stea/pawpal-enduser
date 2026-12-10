import {Folder} from "lucide-react";

import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";

export const DocumentsEmptyState = () => {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg bg-tertiary-900 px-4 py-8 text-center">
      <Folder className="size-8 text-tertiary-500" />
      <Heading variant="subtitle.4">Todavía no hay estudios cargados</Heading>
      <Text className="text-tertiary-500" variant="body.1">
        Subí ecografías, análisis u otros certificados para tenerlos a mano.
      </Text>
    </div>
  );
};
