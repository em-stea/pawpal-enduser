import {useRouter} from "next/navigation";
import {useForm} from "react-hook-form";
import {standardSchemaResolver} from "@hookform/resolvers/standard-schema";
import {useAction} from "next-safe-action/hooks";

import {toast} from "@/shared/components/toast/toast";
import {ROUTES} from "@/shared/lib/route";

import {uploadPetDocument} from "../actions/upload-document";
import {UploadDocumentFormValues, uploadDocumentSchema} from "../schemas/upload-document-schema";

export const useUploadDocument = ({petId}: {petId: number}) => {
  const router = useRouter();

  const form = useForm<UploadDocumentFormValues>({
    resolver: standardSchemaResolver(uploadDocumentSchema),
    defaultValues: {
      petId,
      title: "",
      category: "" as UploadDocumentFormValues["category"],
      studyDate: "",
      source: "",
      notes: "",
    },
  });

  const {executeAsync, isPending} = useAction(uploadPetDocument, {
    onSuccess: () => {
      toast.add({
        type: "success",
        title: "El documento se subió correctamente.",
      });
      form.reset();
      router.push(ROUTES.libreta(petId));
    },
    onError: ({error}) => {
      toast.add({
        type: "error",
        title: error.serverError ?? "No se pudo subir el documento.",
      });
    },
  });

  async function onSubmit(data: UploadDocumentFormValues) {
    await executeAsync(data);
  }

  const handleClose = () => {
    router.push(ROUTES.libreta(petId));
  };

  return {
    form,
    isPending,
    onSubmit,
    handleClose,
  };
};
