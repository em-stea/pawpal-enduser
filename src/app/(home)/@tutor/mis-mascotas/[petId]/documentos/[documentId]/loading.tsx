import {Spinner} from "@/shared/components/spinner/spinner";

export default function ViewDocumentLoading() {
  return (
    <div className="flex h-dvh items-center justify-center bg-tertiary-850">
      <Spinner className="size-6" />
    </div>
  );
}
