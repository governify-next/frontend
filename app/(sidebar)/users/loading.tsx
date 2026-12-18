import { DataTableSkeleton } from "@/components/data-table/data-table-skeleton";
import { SearchFilterSkeleton } from "@/components/filter/search";

export default function UsersLoading() {
  return (
    <>
      <SearchFilterSkeleton />
      <DataTableSkeleton columns={6} />
    </>
  );
}
