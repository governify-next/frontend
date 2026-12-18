import { AuthLayout, AuthLayoutBrand } from "@/components/auth/auth-layout";
import { bootEnv } from "@/lib/bootConfig";

export default function AuthGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthLayout>
      <AuthLayoutBrand>{bootEnv.FRONTEND_APP_NAME}</AuthLayoutBrand>
      {children}
    </AuthLayout>
  );
}
