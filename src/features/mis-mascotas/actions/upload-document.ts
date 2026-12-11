"use server";

import {actionClient} from "@/features/auth/lib/safe-action";

import {uploadDocumentSchema} from "../schemas/upload-document-schema";

export const uploadPetDocument = actionClient
  .inputSchema(uploadDocumentSchema)
  .action(async ({parsedInput}) => {
    await new Promise((resolve) => {
      setTimeout(resolve, 600);
    });

    return {
      id: crypto.randomUUID(),
      petId: parsedInput.petId,
      title: parsedInput.title,
      category: parsedInput.category,
      studyDate: parsedInput.studyDate,
      source: parsedInput.source,
      notes: parsedInput.notes ?? "",
      fileName: parsedInput.file.name,
      fileSize: parsedInput.file.size,
      fileType: parsedInput.file.type,
    };
  });
