import { AuthPanel, AuthPanelHeader } from "@/components/auth/auth-panel";
import { ErrorPage } from "@/components/errors";
import { PageDescription, PageTitle } from "@/components/page/page-content";
import { getOrganizationByInviteToken } from "@/data/organizations/fetch";
import { bootEnv } from "@/lib/bootConfig";
import { RegisterForm } from "./_components/form";

export default async function InvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const organizationResult = await getOrganizationByInviteToken(token);
  if (!organizationResult.ok) {
    return (
      <ErrorPage
        result={organizationResult}
        message="Something went wrong while loading invitation page."
      />
    );
  }
  return (
    <AuthPanel>
      <AuthPanelHeader>
        <PageTitle>Welcome to {bootEnv.FRONTEND_APP_NAME}</PageTitle>
        <PageDescription>
          Fill in the form below to create your account
        </PageDescription>
      </AuthPanelHeader>
      <RegisterForm token={token} />
    </AuthPanel>
  );
}
