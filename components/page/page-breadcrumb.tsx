import { Fragment } from "react";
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
  items,
}: {
  items: (
    | { type: "link"; label: string; href: string }
    | { type: "page"; label: string }
  )[];
}) {
  return (
    <Breadcrumb data-slot="page-breadcrumb">
      <BreadcrumbList>
        {items.map((item, index) => (
          <Fragment key={item.type === "link" ? item.href : item.label}>
            {index > 0 && <BreadcrumbSeparator className="hidden md:block" />}
            {item.type === "link" ? (
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink asChild>
                  <Link href={item.href}>{item.label}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            ) : (
              <BreadcrumbItem>
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              </BreadcrumbItem>
            )}
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
