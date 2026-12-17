export interface IOrganization {
  _id: string;
  name: string;
  displayName?: string;
  description: string;
  roles: IRoleWithMembers[];
  members: number;
  scopes: number;
  collections: number;
  createdBy: string;
}

export type IOrganizationPayload = Pick<
  IOrganization,
  "name" | "description" | "displayName"
>;

export interface IMembership {
  userId: {
    _id: string;
    username: string;
    name: string;
    surname: string;
    email: string;
  };
  roles: IRole[];
}

export type IMembershipPayload = Pick<IMembership["userId"], "username">;

export interface IRole {
  _id: string;
  name: string;
  description: string;
  color: string;
}

export interface IRoleWithMembers extends IRole {
  members: number;
}

export type IRolePayload = Pick<IRole, "name" | "description" | "color">;

export interface IOrganizationSearchFilters {
  nameOrDisplayName?: string;
}
