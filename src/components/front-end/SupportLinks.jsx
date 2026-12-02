import { CircleDollarSign, HelpCircle, RefreshCw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const supportLinks = [
  {
    description: "Hướng dẫn chăm sóc khách hàng",
    href: "/support",
    icon: HelpCircle,
    title: "Trung tâm hỗ trợ",
  },
  {
    description: "Đổi trả nhanh",
    href: "/support?page=return-policy",
    icon: RefreshCw,
    title: "Đổi trả dễ dàng",
  },
  {
    description: "Hàng triệu lượt truy cập",
    href: "/farmer-pricing",
    icon: CircleDollarSign,
    title: "Bán hàng trên LiLi",
  },
];

export default function SupportLinks() {
  return (
    <div className="flex flex-col gap-3">
      {supportLinks.map((link) => (
        <Link
          className="flex items-center gap-2.5 rounded-lg bg-white p-3 transition-all hover:shadow-md min-[400px]:gap-3 min-[400px]:p-4 dark:bg-slate-800"
          href={link.href}
          key={link.href}
        >
          <div className="flex shrink-0 items-center justify-center rounded-lg bg-slate-100 p-2 text-slate-900 min-[400px]:p-3 dark:bg-slate-700 dark:text-slate-100">
            <link.icon size={20} />
          </div>
          <div className="min-w-0">
            <h2 className="break-words font-semibold text-slate-900 text-sm uppercase tracking-wider dark:text-slate-100">
              {link.title}
            </h2>
            <p className="break-words text-slate-500 text-xs dark:text-slate-400">
              {link.description}
            </p>
          </div>
        </Link>
      ))}

      <div className="overflow-hidden rounded-lg">
        <Image
          alt="Khuyến mãi"
          className="h-auto w-full rounded-lg object-cover"
          height={200}
          src="/bottom_banner_image.png"
          width={400}
        />
      </div>
    </div>
  );
}
