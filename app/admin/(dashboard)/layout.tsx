import { Suspense, type ReactNode } from "react";
import { requireAdmin } from "@/lib/auth";
import { AdminShell } from "@/components/admin/admin-shell";

async function AuthenticatedAdminShell({ children }: { children: ReactNode }) {
  const session = await requireAdmin();
  return <AdminShell adminEmail={session.email}>{children}</AdminShell>;
}

export default function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#121520] font-mono text-xs text-[#98A2BD]">
          Checking admin session...
        </div>
      }
    >
      <AuthenticatedAdminShell>{children}</AuthenticatedAdminShell>
    </Suspense>
  );
}
