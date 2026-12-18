import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function PageBreadcrumb({
  children,
  ...props
}: React.ComponentProps<typeof Breadcrumb>) {
  return (
    <Breadcrumb data-slot="page-breadcrumb" {...props}>
      <BreadcrumbList>{children}</BreadcrumbList>
    </Breadcrumb>
  );
}

export function PageBreadcrumbLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbItem className="hidden md:block">
        <BreadcrumbLink asChild>
          <Link href={href}>{children}</Link>
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator className="hidden md:block" />
    </>
  );
}

export function PageBreadcrumbCurrent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BreadcrumbItem>
      <BreadcrumbPage>{children}</BreadcrumbPage>
    </BreadcrumbItem>
  );
}
