import { cva, type VariantProps } from "class-variance-authority";
import { DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils/cn";

const formDialogContentVariants = cva("", {
  variants: {
    size: {
      sm: "sm:max-w-sm",
      md: "sm:max-w-md",
      lg: "sm:max-w-lg",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export function FormDialogContent({
  size,
  className,
  ...props
}: React.ComponentProps<typeof DialogContent> &
  VariantProps<typeof formDialogContentVariants>) {
  return (
    <DialogContent
      className={cn(formDialogContentVariants({ size }), className)}
      {...props}
    />
  );
}
