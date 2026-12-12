import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] bg-white">
      <Loader2 className="h-10 w-10 animate-spin text-neutral-950" />
      <p className="mt-4 text-sm text-neutral-600">Loading...</p>
    </div>
  );
}
