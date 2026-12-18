import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function ButtonSkeleton({
  children,
  size,
}: Pick<React.ComponentProps<typeof Button>, "children" | "size">) {
  return (
    <Skeleton data-slot="button-skeleton" className="flex w-fit" aria-hidden>
      <Button size={size} className="invisible">
        {children}
      </Button>
    </Skeleton>
  );
}
