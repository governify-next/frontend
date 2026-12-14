import {
  IAgreementCollection,
  ICollectionPermissions,
} from "@/types/agreement";
import { IRole } from "@/types/organization";
import { CollectionPermissionsDialog } from "./permissions-dialog";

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
      {permissions && (
        <CollectionPermissionsDialog
          orgName={orgName}
          collectionId={collection._id}
          roles={roles}
          permissions={permissions}
        />
      )}
    </div>
  );
}
