import {Spinner} from "@/shared/components/spinner/spinner";

export default function UploadDocumentLoading() {
  return (
    <div className="flex items-center justify-center py-10">
      <Spinner className="size-6" />
    </div>
  );
}
