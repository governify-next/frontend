import { ItemListSkeleton } from "@/components/item/item-list";
import { SearchFilterSkeleton } from "@/components/filter/search";

export default function OrganizationsLoading() {
  return (
    <>
      <SearchFilterSkeleton />
      <ItemListSkeleton />
    </>
  );
}
