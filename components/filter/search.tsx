"use client";

import { Search } from "lucide-react";
import { debounce, parseAsString, useQueryStates } from "nuqs";
import { paginationSearchParams } from "@/lib/search/pagination";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Skeleton } from "@/components/ui/skeleton";

export function SearchFilter({
  placeholder,
  maxLength,
}: {
  placeholder: string;
  maxLength: number;
}) {
  const [{ q }, setParams] = useQueryStates(
    { q: parseAsString.withDefault(""), page: paginationSearchParams.page },
    { shallow: false },
  );

  return (
    <InputGroup className="sm:max-w-sm">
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

export function SearchFilterSkeleton() {
  return (
    <Skeleton
      data-slot="search-filter-skeleton"
      className="h-9 w-full sm:max-w-sm"
    />
  );
}
