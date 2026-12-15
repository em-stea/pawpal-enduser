import {PetDocument} from "../data/documents.data";

export const getDocument = async (document: PetDocument) => {
  try {
    const response = await fetch(document.url);

    if (!response.ok) {
      throw new Error("Error al descargar el documento");
    }

    const blob = await response.blob();
    const downloadUrl = URL.createObjectURL(blob);

    const link = window.document.createElement("a");

    link.href = downloadUrl;
    link.download = document.title;

    window.document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  } catch (error) {
    console.error("Error al descargar:", error);
  }
};
