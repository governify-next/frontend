"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQueryStates } from "nuqs";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PageActions,
  PageContentHeader,
  PageDescription,
  PageHeading,
  PageTitle,
} from "@/components/page/page-content";
import {
  IAgreementCollection,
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
  collection: IAgreementCollection;
  roles: IRole[];
  permissions: ICollectionPermissions | null;
}) {
  const pathname = usePathname();
  const [searchParams] = useQueryStates(agreementVersionSearchParams);

  return (
    <PageContentHeader>
      <PageHeading>
        <PageTitle>{collection.displayName || collection.name}</PageTitle>
        <PageDescription>{collection.description}</PageDescription>
      </PageHeading>
      <PageActions>
        <Button variant="outline" asChild>
          <Link
            href={serializeAgreementVersionSearchParams(
              `${pathname}/new-version`,
              searchParams,
            )}
          >
            <Plus />
            New version
          </Link>
        </Button>
        {permissions && (
          <CollectionPermissionsDialog
            orgName={orgName}
            collectionId={collection._id}
            roles={roles}
            permissions={permissions}
          />
        )}
      </PageActions>
    </PageContentHeader>
  );
}
