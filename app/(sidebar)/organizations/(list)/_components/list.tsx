"use client";
import Link from "next/link";
import {
  Building2,
  FileText,
  Network,
  SearchX,
  Shield,
  Users,
} from "lucide-react";
import { Item, ItemTitle } from "@/components/ui/item";
import { OrganizationAvatar } from "@/components/avatar/organization-avatar";
import {
  ItemList,
  ItemListContent,
  ItemListDescription,
  ItemListMedia,
} from "@/components/item/item-list";
import { ItemStat, ItemStats } from "@/components/item/item-stats";
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@/components/empty/empty-state";
import { IOrganization } from "@/types/organization";
import { Pagination } from "@/types/pagination";

export function OrganizationsList({
  organizations,
  pagination,
  query,
}: {
  organizations: IOrganization[];
  pagination: Pagination;
  query: string;
}) {
  return (
    <ItemList
      data={organizations}
      pagination={pagination}
      itemLabel="organizations"
      empty={
        query ? (
          <EmptyState>
            <EmptyStateMedia>
              <SearchX />
            </EmptyStateMedia>
            <EmptyStateTitle>No organizations found</EmptyStateTitle>
            <EmptyStateDescription>
              No organizations match &quot;{query}&quot;. Try a different
              search.
            </EmptyStateDescription>
          </EmptyState>
        ) : (
          <EmptyState>
            <EmptyStateMedia>
              <Building2 />
            </EmptyStateMedia>
            <EmptyStateTitle>No organizations yet</EmptyStateTitle>
            <EmptyStateDescription>
              Organizations you belong to or can manage will appear here.
            </EmptyStateDescription>
          </EmptyState>
        )
      }
      renderItem={(org) => {
        const title = org.displayName || org.name;
        return (
          <Item variant="outline" asChild>
            <Link href={`/organizations/${org.name}`}>
              <ItemListMedia>
                <OrganizationAvatar label={title} />
              </ItemListMedia>
              <ItemListContent>
                <ItemTitle>{title}</ItemTitle>
                {org.description && (
                  <ItemListDescription>{org.description}</ItemListDescription>
                )}
              </ItemListContent>
              <ItemStats>
                <ItemStat
                  icon={Users}
                  tone="sky"
                  count={org.members}
                  label="member"
                />
                <ItemStat
                  icon={Shield}
                  tone="violet"
                  count={org.roles.length}
                  label="role"
                />
                <ItemStat
                  icon={Network}
                  tone="amber"
                  count={org.scopes}
                  label="scope"
                />
                <ItemStat
                  icon={FileText}
                  tone="green"
                  count={org.collections}
                  label="agreement collection"
                />
              </ItemStats>
            </Link>
          </Item>
        );
      }}
    />
  );
}
