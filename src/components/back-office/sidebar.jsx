"use client";

import {
  BadgeDollarSign,
  Building2,
  ChevronDown,
  FolderTree,
  Image as ImageIcon,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Menu,
  Package,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Store,
  Tags,
  Ticket,
  Truck,
  User,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useState } from "react";
import { toast } from "sonner";
import Loading from "@/app/loading";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useSidebar } from "./sidebar-provider";

const catalogLinks = [
  { href: "/dashboard/products", icon: Package, label: "Sản phẩm" },
  { href: "/dashboard/categories", icon: Tags, label: "Danh mục" },
  { href: "/dashboard/coupons", icon: Ticket, label: "Mã giảm giá" },
  { href: "/dashboard/banners", icon: ImageIcon, label: "Banner cửa hàng" },
];

const navLinks = [
  { href: "/dashboard/customers", icon: Users, label: "Khách hàng" },
  { href: "/dashboard/markets", icon: Store, label: "Chợ" },
  { href: "/dashboard/farmers", icon: Truck, label: "Nông dân" },
  { href: "/dashboard/orders", icon: ShoppingBag, label: "Đơn hàng" },
  { href: "/dashboard/sales", icon: BadgeDollarSign, label: "Doanh số" },
  { href: "/dashboard/staff", icon: UserCog, label: "Nhân viên" },
  { href: "/dashboard/community", icon: Building2, label: "Cộng đồng" },
  { href: "/dashboard/wallet", icon: Wallet, label: "Ví" },
  { href: "/dashboard/support", icon: LifeBuoy, label: "Hỗ trợ" },
  { href: "/dashboard/settings", icon: Settings, label: "Cài đặt" },
  { href: "/", icon: ShoppingCart, label: "Cửa hàng trực tuyến" },
];

function SidebarContent() {
  const pathname = usePathname();
  const router = useRouter();
  const { close } = useSidebar();
  const [catalogOpen, setCatalogOpen] = useState(
    catalogLinks.some((link) => pathname.startsWith(link.href)),
  );
  const { data: session, status } = useSession();

  async function handleLogout() {
    close();
    await signOut({ redirect: false });
    toast.success("Đăng xuất thành công");
    router.push("/");
    router.refresh();
  }

  if (status === "loading") return <Loading />;

  const role = session?.user?.role?.toLowerCase();
  const isApprovedFarmer = role === "farmer" && session?.user?.status === true;
  let visibleNavLinks = navLinks;
  let visibleCatalogLinks = catalogLinks;

  if (role === "farmer" && !isApprovedFarmer) {
    // Nông dân chưa được duyệt: giữ Hỗ trợ (hỏi về trạng thái duyệt) và
    // cửa hàng trực tuyến (để đăng xuất từ user-avatar), ẩn quản lý
    visibleNavLinks = [
      { href: "/dashboard/support", icon: LifeBuoy, label: "Hỗ trợ" },
      { href: "/", icon: ShoppingCart, label: "Cửa hàng trực tuyến" },
    ];
    visibleCatalogLinks = [];
  } else if (role === "farmer") {
    visibleNavLinks = [
      { href: "/dashboard/sales", icon: BadgeDollarSign, label: "Doanh số" },
      { href: "/dashboard/community", icon: Building2, label: "Cộng đồng" },
      { href: "/dashboard/wallet", icon: Wallet, label: "Ví" },
      { href: "/dashboard/support", icon: LifeBuoy, label: "Hỗ trợ" },
      { href: "/dashboard/settings", icon: Settings, label: "Cài đặt" },
      { href: "/dashboard/profile", icon: User, label: "Hồ sơ" },
      // Mục "Đơn hàng của tôi" bị bỏ đối với nông dân: nông dân muốn mua hàng
      // nên dùng một tài khoản khách hàng thường riêng để tránh nhầm lẫn.
      { href: "/", icon: ShoppingCart, label: "Cửa hàng trực tuyến" },
    ];
    // Nông dân chỉ quản lý sản phẩm và mã giảm giá do mình tạo
    visibleCatalogLinks = [
      { href: "/dashboard/products", icon: Package, label: "Sản phẩm" },
      { href: "/dashboard/coupons", icon: Ticket, label: "Mã giảm giá" },
    ];
  } else if (role === "user") {
    visibleNavLinks = [
      {
        href: "/dashboard/orders",
        icon: ShoppingBag,
        label: "Đơn hàng của tôi",
      },
      { href: "/dashboard/profile", icon: User, label: "Hồ sơ" },
      { href: "/", icon: ShoppingCart, label: "Cửa hàng trực tuyến" },
    ];
    visibleCatalogLinks = [];
  }

  return (
    <div className="flex h-full flex-col">
      <div className="px-4 py-4 sm:px-6 sm:py-5">
        <Link href="/dashboard">
          <Image
            alt="Logo cửa hàng"
            className="h-auto w-36"
            height={30}
            priority
            src="/logo.svg"
            width={132}
          />
        </Link>
      </div>

      <ScrollArea className="flex-1 px-3">
        <ul className="space-y-1">
          <li>
            <Button
              className="w-full justify-start gap-3"
              variant={pathname === "/dashboard" ? "secondary" : "ghost"}
            >
              <Link
                className="flex min-w-0 items-center gap-3"
                href="/dashboard"
              >
                <LayoutDashboard className="shrink-0" size={18} />
                <span className="truncate">Bảng điều khiển</span>
              </Link>
            </Button>
          </li>

          {visibleCatalogLinks.length > 0 && (
            <li>
              <Button
                className="w-full justify-between"
                onClick={() => setCatalogOpen((p) => !p)}
                variant={
                  visibleCatalogLinks.some((l) => pathname.startsWith(l.href))
                    ? "secondary"
                    : "ghost"
                }
              >
                <span className="flex items-center gap-3">
                  <FolderTree size={18} />
                  Danh mục
                </span>
                <ChevronDown
                  className={cn(
                    "transition-transform duration-200",
                    catalogOpen && "rotate-180",
                  )}
                  size={14}
                />
              </Button>
              {catalogOpen && (
                <ul className="mt-1 ml-4 space-y-0.5 border-l pl-3">
                  {visibleCatalogLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive =
                      pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);
                    return (
                      <li key={link.href}>
                        <Button
                          className="w-full justify-start gap-2"
                          size="sm"
                          variant={isActive ? "secondary" : "ghost"}
                        >
                          <Link
                            className="flex min-w-0 items-center gap-2 dark:text-slate-300"
                            href={link.href}
                          >
                            <Icon className="shrink-0" size={14} />
                            <span className="truncate">{link.label}</span>
                          </Link>
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          )}

          {visibleNavLinks.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <Button
                  className="w-full justify-start gap-3"
                  variant={isActive ? "secondary" : "ghost"}
                >
                  <Link
                    className="flex min-w-0 items-center gap-3"
                    href={link.href}
                  >
                    <Icon className="shrink-0" size={18} />
                    <span className="truncate">{link.label}</span>
                  </Link>
                </Button>
              </li>
            );
          })}
        </ul>
      </ScrollArea>

      <div className="mt-auto px-3 pb-3">
        <button
          className="flex w-full items-center gap-3 rounded bg-slate-600 px-3 py-2 text-sm text-white hover:bg-slate-700"
          onClick={handleLogout}
          type="button"
        >
          <LogOut size={18} />
          <span>Đăng xuất</span>
        </button>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const { isOpen, toggle, close } = useSidebar();

  return (
    <>
      {/* Sidebar máy tính */}
      <aside className="hidden border-slate-200 border-r bg-white shadow-md lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:flex lg:w-60 lg:flex-col dark:border-slate-700 dark:bg-slate-800">
        <SidebarContent />
      </aside>

      {/* Sidebar di động */}
      <Sheet onOpenChange={(open) => (open ? toggle() : close())} open={isOpen}>
        <Button
          className="fixed top-3 left-3 z-40 lg:hidden"
          onClick={toggle}
          size="icon-sm"
          variant="ghost"
        >
          <Menu size={20} />
          <span className="sr-only">Chuyển đổi menu</span>
        </Button>
        <SheetContent
          className="w-56 max-w-[calc(100vw-1rem)] border-slate-200 bg-white p-0 sm:w-60 dark:border-slate-700 dark:bg-slate-800"
          side="left"
        >
          <SheetTitle className="sr-only">Điều hướng</SheetTitle>
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  );
}
