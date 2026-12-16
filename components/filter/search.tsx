"use client";

import { Search } from "lucide-react";
import { debounce, parseAsString, useQueryStates } from "nuqs";
import { cn } from "@/lib/utils/cn";
import { paginationSearchParams } from "@/lib/search/pagination";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";

export function SearchFilter({
  placeholder,
  maxLength,
  className,
}: {
  placeholder: string;
  maxLength: number;
  className?: string;
}) {
  const [{ q }, setParams] = useQueryStates(
    { q: parseAsString.withDefault(""), page: paginationSearchParams.page },
    { shallow: false },
  );

  return (
    <InputGroup className={cn("min-w-0", className)}>
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput
        placeholder={placeholder}
        maxLength={maxLength}
        value={q}
        onChange={(e) =>
          setParams(
            { q: e.target.value || null, page: 1 },
            {
              limitUrlUpdates: e.target.value ? debounce(300) : undefined,
            },
          )
        }
      />
    </InputGroup>
  );
}
