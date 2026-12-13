import { ReactNode } from "react";
import { Cable, ChevronDown, CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { IExpandedGuarantee } from "@/types/agreement";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import {
  DATA_SOURCES_SECTION_ID,
  IConfigurationFormValue,
  hasDataSourcesSection,
} from "../form";

export function NewVersionSectionNav({
  guarantees,
  configurations,
  invalidSections,
  activeSection,
  onSelect,
}: {
  guarantees: IExpandedGuarantee[];
  configurations: IConfigurationFormValue[];
  invalidSections: Set<string>;
  activeSection: string;
  onSelect: (sectionId: string) => void;
}) {
  const renderSectionButton = (
    { id, title }: { id: string; title: string },
    { count, icon }: { count?: number; icon?: ReactNode },
  ) => {
    const isInvalid = invalidSections.has(id);
    return (
      <button
        type="button"
        title={title}
        aria-current={activeSection === id ? "true" : undefined}
        onClick={() => onSelect(id)}
        className={cn(
          "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm leading-snug outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
          activeSection === id && "bg-muted font-medium",
          isInvalid && "text-destructive hover:text-destructive",
        )}
      >
        {icon}
        <span className="line-clamp-3 flex-1">{title}</span>
        {isInvalid && (
          <CircleAlert aria-label="Has errors" className="size-3.5 shrink-0" />
        )}
        {count !== undefined && (
          <Badge
            variant="muted"
            className={cn(
              "group-hover:bg-background",
              activeSection === id && "bg-background",
            )}
          >
            {count}
          </Badge>
        )}
      </button>
    );
  };

  return (
    <ul className="flex flex-col gap-2 pt-2">
      {hasDataSourcesSection(guarantees) && (
        <li>
          {renderSectionButton(
            { id: DATA_SOURCES_SECTION_ID, title: "Data sources" },
            {
              icon: (
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md border bg-background text-muted-foreground">
                  <Cable className="size-4" />
                </span>
              ),
            },
          )}
        </li>
      )}
      <li>
        <Collapsible defaultOpen className="flex flex-col gap-1">
          <CollapsibleTrigger asChild>
            <button
              type="button"
              className="group sticky top-0 z-10 flex w-full cursor-pointer items-center gap-2 rounded-md bg-[color-mix(in_srgb,var(--color-muted)_40%,var(--color-background))] px-2 py-1.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="shrink-0 text-xs font-medium whitespace-nowrap text-muted-foreground uppercase">
                Guarantees
              </span>
              <Badge variant="muted">{guarantees.length}</Badge>
              {guarantees.some(({ guaranteeTemplateName }) =>
                invalidSections.has(guaranteeTemplateName),
              ) && (
                <CircleAlert
                  aria-label="Has errors"
                  className="size-3.5 shrink-0 text-destructive"
                />
              )}
              <Separator className="shrink" />
              <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
            </button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="flex flex-col gap-1">
              {guarantees.map(({ guaranteeTemplateName, info }) => (
                <li key={guaranteeTemplateName}>
                  {renderSectionButton(
                    { id: guaranteeTemplateName, title: info.title },
                    {
                      count: configurations.filter(
                        ({ guaranteeName }) =>
                          guaranteeName === guaranteeTemplateName,
                      ).length,
                    },
                  )}
                </li>
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      </li>
    </ul>
  );
}
