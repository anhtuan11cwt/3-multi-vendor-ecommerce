"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { toast } from "sonner";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await signOut({ redirect: false });
    toast.success("Đăng xuất thành công");
    router.push("/");
    router.refresh();
  }

  return (
    <button
      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 font-medium text-slate-50 text-sm transition-all hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600"
      onClick={handleLogout}
      type="button"
    >
      <LogOut className="h-4 w-4" />
      Đăng xuất
    </button>
  );
}
