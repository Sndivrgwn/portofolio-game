import { Suspense } from "react";
import { getSiteConfigAdmin } from "@/lib/data";
import { SettingsForm } from "@/components/admin/settings-form";

async function SettingsPageContent() {
  const config = await getSiteConfigAdmin();
  return <SettingsForm config={config} />;
}

export default function AdminSettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="font-mono text-xs text-[#98A2BD]">
          Loading settings...
        </div>
      }
    >
      <SettingsPageContent />
    </Suspense>
  );
}
