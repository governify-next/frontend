import { ItemListSkeleton } from "@/components/item/item-list-skeleton";
import { SearchFilterSkeleton } from "@/components/filter/search";

export default function OrganizationsLoading() {
  return (
    <>
      <SearchFilterSkeleton />
      <ItemListSkeleton />
    </>
  );
}
