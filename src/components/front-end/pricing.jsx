import { BadgeCheck, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const plans = [
  {
    description: "Phù hợp cho nông dân mới bắt đầu bán hàng trên nền tảng.",
    features: [
      "Đăng bán tối đa 10 sản phẩm",
      "Phí nền tảng 3% trên mỗi đơn hàng",
      "Thống kê doanh số cơ bản",
      "Hỗ trợ qua email trong 48 giờ",
    ],
    highlighted: false,
    name: "Bạc",
    plan: "Silver",
    price: "299.000",
    tagline: "Khởi đầu",
  },
  {
    description: "Lựa chọn phổ biến cho nông dân có quy mô bán hàng ổn định.",
    features: [
      "Đăng bán tối đa 50 sản phẩm",
      "Phí nền tảng 2% trên mỗi đơn hàng",
      "Thống kê doanh số nâng cao",
      "Hỗ trợ ưu tiên trong 12 giờ",
      "Mã giảm giá riêng cho cửa hàng",
    ],
    highlighted: true,
    name: "Vàng",
    plan: "Gold",
    price: "599.000",
    tagline: "Phổ biến",
  },
  {
    description: "Dành cho hợp tác xã và nông dân sản lượng lớn.",
    features: [
      "Không giới hạn số lượng sản phẩm",
      "Phí nền tảng 1% trên mỗi đơn hàng",
      "Thống kê doanh số theo khoảng thời gian",
      "Hỗ trợ riêng trong 4 giờ",
      "Vị trí ưu tiên trong danh mục",
    ],
    highlighted: false,
    name: "Kim cương",
    plan: "Platinum",
    price: "999.000",
    tagline: "Doanh nghiệp",
  },
];

export default function Pricing() {
  return (
    <div className="space-y-6 min-[400px]:space-y-8">
      <div className="mx-auto max-w-2xl space-y-2.5 text-center min-[400px]:space-y-3">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-lime-100 px-2.5 py-1 font-medium text-lime-800 text-xs sm:gap-2 sm:px-3 dark:bg-lime-900/40 dark:text-lime-300">
          <Sparkles className="shrink-0" size={14} />
          Bảng giá dành cho nông dân
        </span>
        <h1 className="text-balance font-bold text-slate-900 text-xl sm:text-3xl min-[400px]:text-2xl dark:text-slate-100">
          Bán hàng trên LiLi với mức phí minh bạch
        </h1>
        <p className="break-words text-slate-600 text-sm sm:text-base dark:text-slate-400">
          Nền tảng đóng vai trò trung gian kết nối nông dân với khách hàng. Chọn
          gói dịch vụ phù hợp, thanh toán phí nền tảng và bắt đầu đăng bán sản
          phẩm của bạn.
        </p>
      </div>

      <div className="grid gap-3 sm:gap-6 md:grid-cols-3 min-[400px]:gap-4">
        {plans.map((item) => (
          <Card
            className={cn(
              "relative flex flex-col bg-white dark:bg-slate-800 max-[400px]:[--card-spacing:--spacing(4)]",
              item.highlighted &&
                "border-lime-500 shadow-lg dark:border-lime-500",
            )}
            key={item.plan}
          >
            {item.highlighted && (
              <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-lime-600 px-3 py-1 font-medium text-white text-xs">
                <BadgeCheck size={14} />
                {item.tagline}
              </span>
            )}

            <CardHeader className="space-y-2 text-center">
              <CardTitle className="text-lg">{item.name}</CardTitle>
              <p className="text-slate-500 text-xs dark:text-slate-400">
                {item.description}
              </p>
              <p className="font-bold text-lg text-slate-900 min-[400px]:text-xl dark:text-slate-100">
                {item.price}
                <span className="font-normal text-slate-500 text-sm dark:text-slate-400">
                  {" "}
                  đ/tháng
                </span>
              </p>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col gap-4">
              <ul className="space-y-2 text-slate-600 text-sm dark:text-slate-300">
                {item.features.map((feature) => (
                  <li className="flex items-start gap-2" key={feature}>
                    <Check
                      className="mt-0.5 shrink-0 text-lime-600 dark:text-lime-400"
                      size={16}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <Link
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "w-full",
                    item.highlighted
                      ? "bg-lime-600 text-white hover:bg-lime-700"
                      : "bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200",
                  )}
                  href={`/register-farmer?plan=${item.plan}`}
                >
                  Chọn gói {item.name}
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-center text-slate-500 text-xs dark:text-slate-400">
        Gói dịch vụ chỉ được lưu lại khi bạn hoàn tất đăng ký. Bạn có thể thay
        đổi gói sau khi đăng nhập vào bảng điều khiển.
      </p>
    </div>
  );
}
