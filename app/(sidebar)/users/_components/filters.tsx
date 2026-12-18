"use client";

import { SystemRole, UserStatus } from "@/types/user";
import { FilterDropdown } from "@/components/filter/dropdown";
import { SearchFilter } from "@/components/filter/search";
import { FilterBar, FilterBarGroup } from "@/components/filter/filter-bar";
import { useQueryStates } from "nuqs";
import { userSearchParams } from "../search-params";
import { enumOptions } from "@/lib/utils/formatter";

export function UsersFilters() {
  const [{ systemRole, status }, setParams] = useQueryStates(userSearchParams, {
    shallow: false,
  });

  return (
    <FilterBar>
      <SearchFilter placeholder="Search users" maxLength={100} />

      <FilterBarGroup>
        <FilterDropdown
          allLabel="All roles"
          value={systemRole}
          options={enumOptions(SystemRole)}
          onSelect={(systemRole) => setParams({ systemRole, page: 1 })}
        />
        <FilterDropdown
          allLabel="All statuses"
          value={status}
          options={enumOptions(UserStatus)}
          onSelect={(status) => setParams({ status, page: 1 })}
        />
      </FilterBarGroup>
    </FilterBar>
  );
}
