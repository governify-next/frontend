import { AuthPanel, AuthPanelHeader } from "@/components/auth/auth-panel";
import { PageDescription, PageTitle } from "@/components/page/page-content";
import { LoginForm } from "./_components/form";

export default function LoginPage() {
  return (
    <AuthPanel>
      <AuthPanelHeader>
        <PageTitle>Login to your account</PageTitle>
        <PageDescription>
          Enter your username or email below to login to your account
        </PageDescription>
      </AuthPanelHeader>
      <LoginForm />
    </AuthPanel>
  );
}
