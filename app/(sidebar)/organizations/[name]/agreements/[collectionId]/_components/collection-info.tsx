"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQueryStates } from "nuqs";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CollectionPermission,
  IAgreementCollectionWithActions,
  ICollectionPermissions,
} from "@/types/agreement";
import { IRole } from "@/types/organization";
import { CollectionPermissionsDialog } from "./permissions-dialog";
import {
  agreementVersionSearchParams,
  serializeAgreementVersionSearchParams,
} from "../search-params";

export function AgreementCollectionDetails({
  orgName,
  collection,
  roles,
  permissions,
}: {
  orgName: string;
  collection: IAgreementCollectionWithActions;
  roles: IRole[];
  permissions: ICollectionPermissions | null;
}) {
  const pathname = usePathname();
  const [searchParams] = useQueryStates(agreementVersionSearchParams);

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-2">
        <span className="font-semibold text-2xl">
          {(collection.displayName || collection.name).toUpperCase()}
        </span>
        <span className="text-sm text-muted-foreground">
          {collection.description}
        </span>
      </div>
      <div className="flex flex-wrap justify-end gap-2">
        {collection.allowedActions[CollectionPermission.CREATE_VERSION] && (
          <Button variant="outline" asChild>
            <Link
              href={serializeAgreementVersionSearchParams(
                `${pathname}/new-configuration`,
                searchParams,
              )}
            >
              <Plus />
              New configuration
            </Link>
          </Button>
        )}
        {permissions && (
          <CollectionPermissionsDialog
            orgName={orgName}
            collectionId={collection._id}
            roles={roles}
            permissions={permissions}
          />
        )}
      </div>
    </div>
  );
}
