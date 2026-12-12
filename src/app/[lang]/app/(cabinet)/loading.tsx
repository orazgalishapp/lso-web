import { Loader2Icon } from "lucide-react";

export default function CabinetLoading() {
  return (
    <div role="status" aria-busy="true" className="grid min-h-[40vh] place-items-center text-muted-foreground">
      <Loader2Icon className="size-6 animate-spin" />
    </div>
  );
}
