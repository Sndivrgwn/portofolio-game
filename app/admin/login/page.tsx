import Link from "next/link";
import { Terminal } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";

export const metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#121520] px-4 py-12">
      <div className="w-full max-w-md border-4 border-[#36415E] bg-[#1A1F2E] p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3 border-b-2 border-[#232A3D] pb-4">
          <div className="flex h-10 w-10 items-center justify-center border-2 border-[#FFB800] bg-[#FFB800]/10 text-[#FFB800]">
            <Terminal className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-pixel text-xs text-[#FFB800]">ADMIN ACCESS</h1>
            <p className="mt-1 font-mono text-xs text-[#98A2BD]">
              Single-Admin Portfolio CMS
            </p>
          </div>
        </div>

        <LoginForm />

        <div className="mt-6 border-t-2 border-[#232A3D] pt-4 text-center">
          <Link
            href="/"
            className="font-mono text-xs text-[#6E7A99] hover:text-[#2CE8A2]"
          >
            ← Back to Public Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
