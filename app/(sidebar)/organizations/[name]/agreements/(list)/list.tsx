"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FileText, Pencil, Play, Plus, Square } from "lucide-react";
import { ItemTitle } from "@/components/ui/item";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ItemAccent } from "@/components/item/item-accent";
import { ItemLegend, ItemLegendItem } from "@/components/item/item-legend";
import {
  ItemList,
  ItemListActions,
  ItemListActionsSeparator,
  ItemListContent,
  ItemListDescription,
  ItemListLink,
  ItemListMeta,
} from "@/components/item/item-list";
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@/components/empty/empty-state";
import {
  CollectionPermission,
  IAgreementCollection,
  IAgreementCollectionPayload,
  IAgreementCollectionWithActions,
} from "@/types/agreement";
import { updateAgreementCollection } from "@/data/agreements/actions";
import { useTrackingToggle } from "@/hooks/use-tracking-toggle";
import { EditAgreementDialog } from "./_components/edit-form";
import { serializeNewVersionSearchParams } from "../[collectionId]/new-version/search-params";

export function AgreementsList({
  orgName,
  collections,
}: {
  orgName: string;
  collections: (IAgreementCollectionWithActions & { autoTracking: boolean })[];
}) {
  const router = useRouter();
  const [collectionToEdit, setCollectionToEdit] =
    useState<IAgreementCollection | null>(null);
  const { canToggleTracking, toggleTracking } = useTrackingToggle(orgName);

  const handleAgreementEdit = async (payload: IAgreementCollectionPayload) => {
    const result = await updateAgreementCollection(
      orgName,
      collectionToEdit!._id,
      collectionToEdit!.auditableVersionNumber,
      payload,
    );

    if (!result.ok) {
      toast.error(result.error);
      return false;
    }

    router.refresh();
    toast.success("Agreement updated.");
    return true;
  };

  return (
    <>
      {collections.length > 0 && (
        <ItemLegend>
          <ItemLegendItem tone="success">Auto-tracking</ItemLegendItem>
          <ItemLegendItem tone="muted">Not tracking</ItemLegendItem>
        </ItemLegend>
      )}
      <ItemList
        data={collections}
        itemLabel="agreements"
        empty={
          <EmptyState>
            <EmptyStateMedia>
              <FileText />
            </EmptyStateMedia>
            <EmptyStateTitle>No agreements yet</EmptyStateTitle>
            <EmptyStateDescription>
              Agreements of this organization will appear here.
            </EmptyStateDescription>
          </EmptyState>
        }
        renderItem={(collection) => {
          const hasVersions = collection.agreementVersions.length > 0;
          const title = collection.displayName || collection.name;
          const auditableVersion = collection.agreementVersions.find(
            (version) =>
              version.versionNumber === collection.auditableVersionNumber,
          );
          const showTrackingToggle =
            auditableVersion !== undefined &&
            canToggleTracking(collection, auditableVersion);

          return (
            <ItemAccent
              tone={collection.autoTracking ? "success" : "muted"}
              label={
                collection.autoTracking
                  ? "Automatic monitoring active"
                  : "Automatic monitoring inactive"
              }
            >
              <ItemListContent>
                <ItemTitle>
                  {hasVersions ? (
                    <ItemListLink
                      href={`/organizations/${orgName}/agreements/${collection._id}`}
                    >
                      {title}
                    </ItemListLink>
                  ) : (
                    title
                  )}
                </ItemTitle>
                {collection.description && (
                  <ItemListDescription>
                    {collection.description}
                  </ItemListDescription>
                )}
              </ItemListContent>
              <ItemListActions>
                <ItemListMeta hideBelow="xl">
                  {collection.auditableVersionNumber !== null && (
                    <Badge variant="muted">
                      v{collection.auditableVersionNumber}
                    </Badge>
                  )}
                  {collection.auditableVersionNumber === null &&
                    (hasVersions ? "No active version" : "No versions yet")}
                </ItemListMeta>
                <ItemListActionsSeparator />
                {collection.allowedActions[CollectionPermission.EDIT] && (
                  <Button
                    variant="warning"
                    size="icon-sm"
                    title="Edit agreement"
                    aria-label={`Edit agreement ${title}`}
                    onClick={() => setCollectionToEdit(collection)}
                  >
                    <Pencil />
                  </Button>
                )}
                {showTrackingToggle &&
                  (collection.autoTracking ? (
                    <Button
                      variant="destructive"
                      size="icon-sm"
                      title="Stop tracking"
                      aria-label={`Stop tracking agreement ${title}`}
                      onClick={() =>
                        toggleTracking(
                          collection,
                          auditableVersion.versionNumber,
                          false,
                        )
                      }
                    >
                      <Square />
                    </Button>
                  ) : (
                    <Button
                      variant="success"
                      size="icon-sm"
                      title="Start tracking"
                      aria-label={`Start tracking agreement ${title}`}
                      onClick={() =>
                        toggleTracking(
                          collection,
                          auditableVersion.versionNumber,
                          true,
                        )
                      }
                    >
                      <Play />
                    </Button>
                  ))}
                <Button
                  variant="primaryLight"
                  size="icon-sm"
                  title="New version"
                  aria-label={`New version of agreement ${title}`}
                  asChild
                >
                  <Link
                    href={serializeNewVersionSearchParams(
                      `/organizations/${orgName}/agreements/${collection._id}/new-version`,
                      { origin: "list" },
                    )}
                  >
                    <Plus />
                  </Link>
                </Button>
              </ItemListActions>
            </ItemAccent>
          );
        }}
      />
      {collectionToEdit && (
        <EditAgreementDialog
          agreement={collectionToEdit}
          open={true}
          onOpenChange={() => setCollectionToEdit(null)}
          onAgreementChange={handleAgreementEdit}
        />
      )}
    </>
  );
}
