"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  FileText,
  Pencil,
  Play,
  Plus,
  ShieldCheck,
  Square,
} from "lucide-react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ItemList } from "@/components/item/item-list";
import {
  CollectionPermission,
  IAgreementCollection,
  IAgreementCollectionPayload,
  IAgreementCollectionWithActions,
} from "@/types/agreement";
import { updateAgreementCollection } from "@/data/agreements/actions";
import { cn } from "@/lib/utils/cn";
import { useTrackingToggle } from "@/hooks/use-tracking-toggle";
import { EditAgreementDialog } from "./_components/edit-form";
import { CollectionPermissionsDialog } from "../[collectionId]/_components/permissions-dialog";
import { serializeNewVersionSearchParams } from "../[collectionId]/new-version/search-params";

const trackingColor = (active: boolean) =>
  active ? "bg-success" : "bg-muted-foreground/30";

function TrackingLegend() {
  return (
    <div className="flex justify-end gap-4 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <span className={cn("h-3 w-1 rounded-full", trackingColor(true))} />
        Auto-tracking
      </span>
      <span className="flex items-center gap-1.5">
        <span className={cn("h-3 w-1 rounded-full", trackingColor(false))} />
        Not tracking
      </span>
    </div>
  );
}

export function AgreementsList({
  orgName,
  collections,
  isAdmin,
}: {
  orgName: string;
  collections: (IAgreementCollectionWithActions & { autoTracking: boolean })[];
  isAdmin: boolean;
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
    <div className="flex w-full flex-col gap-2">
      {collections.length > 0 && <TrackingLegend />}
      <ItemList
        data={collections}
        itemLabel="agreements"
        empty={{
          icon: <FileText />,
          title: "No agreements yet",
          description: "Agreements of this organization will appear here.",
        }}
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
            <Item
              variant="outline"
              className="relative overflow-hidden pl-5 has-[a:focus-visible]:border-ring has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute inset-y-0 left-0 w-1",
                  trackingColor(collection.autoTracking),
                )}
              />
              <ItemContent className="min-w-0">
                <ItemTitle>
                  {hasVersions ? (
                    <Link
                      href={`/organizations/${orgName}/agreements/${collection._id}`}
                      className="outline-none after:absolute after:inset-0"
                    >
                      {title}
                    </Link>
                  ) : (
                    title
                  )}
                </ItemTitle>
                {collection.description && (
                  <ItemDescription className="break-words">
                    {collection.description}
                  </ItemDescription>
                )}
                <span className="sr-only">
                  {collection.autoTracking
                    ? "Automatic monitoring active"
                    : "Automatic monitoring inactive"}
                </span>
              </ItemContent>
              <ItemActions className="relative gap-1">
                <div className="hidden text-xs text-muted-foreground @sm/main:block">
                  {collection.auditableVersionNumber !== null && (
                    <Badge variant="muted">
                      v{collection.auditableVersionNumber}
                    </Badge>
                  )}
                  {collection.auditableVersionNumber === null &&
                    (hasVersions
                      ? "No active configuration"
                      : "No configurations yet")}
                </div>
                <Separator
                  orientation="vertical"
                  className="mx-2 hidden data-vertical:h-5 data-vertical:self-center @sm/main:not-last:block"
                />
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
                {collection.allowedActions[
                  CollectionPermission.CREATE_VERSION
                ] && (
                  <Button
                    variant="violet"
                    size="icon-sm"
                    title="New configuration"
                    aria-label={`New configuration of agreement ${title}`}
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
                )}
                {isAdmin && (
                  <CollectionPermissionsDialog
                    orgName={orgName}
                    collectionId={collection._id}
                  >
                    <Button
                      variant="primaryLight"
                      size="icon-sm"
                      title="Manage permissions"
                      aria-label={`Manage permissions of agreement ${title}`}
                    >
                      <ShieldCheck />
                    </Button>
                  </CollectionPermissionsDialog>
                )}
              </ItemActions>
            </Item>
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
    </div>
  );
}
