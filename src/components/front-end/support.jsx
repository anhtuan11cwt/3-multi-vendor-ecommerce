import {
  CircleDollarSign,
  HelpCircle,
  PackageSearch,
  RefreshCw,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Nội dung hướng dẫn cho từng chủ đề, chọn theo search param `page`
const topics = [
  {
    description: "Các bước để đặt một đơn hàng thành công",
    icon: PackageSearch,
    key: "place-order",
    steps: [
      "Tìm kiếm sản phẩm bạn cần mua hoặc chọn theo danh mục.",
      "Bấm vào sản phẩm, chọn số lượng rồi bấm “Thêm vào giỏ hàng”.",
      "Mở giỏ hàng và bấm “Thanh toán” để kiểm tra lại đơn hàng.",
      "Điền thông tin giao hàng: họ tên, số điện thoại, tỉnh/thành, phường/xã.",
      "Chọn phương thức thanh toán và xác nhận đặt hàng.",
      "Kiểm tra email xác nhận đơn hàng và mã đơn hàng của bạn.",
    ],
    title: "Đặt hàng",
  },
  {
    description: "Theo dõi trạng thái đơn hàng của bạn",
    icon: Truck,
    key: "track-your-order",
    steps: [
      "Đăng nhập vào tài khoản bạn đã dùng để đặt hàng.",
      "Vào “Đơn hàng của tôi” trong bảng điều khiển.",
      "Chọn đơn hàng cần theo dõi để xem trạng thái hiện tại.",
      "Trạng thái gồm: Chờ xử lý, Đang xử lý, Đang giao và Đã giao.",
      "Nếu đơn đã giao mà bạn chưa nhận được hàng, hãy liên hệ bộ phận hỗ trợ.",
    ],
    title: "Theo dõi đơn hàng",
  },
  {
    description: "Các phương thức thanh toán được hỗ trợ",
    icon: CircleDollarSign,
    key: "pay-for-your-order",
    steps: [
      "Ở bước thanh toán, chọn phương thức phù hợp: COD, thẻ hoặc ví điện tử.",
      "Với thanh toán khi nhận hàng (COD), bạn trả tiền trực tiếp cho shipper.",
      "Với thẻ/ví điện tử, hệ thống sẽ chuyển bạn sang trang cổng thanh toán.",
      "Không đóng trang cho đến khi nhận được thông báo thanh toán thành công.",
      "Nếu tiền đã bị trừ nhưng đơn chưa được xác nhận, hãy liên hệ hỗ trợ.",
    ],
    title: "Thanh toán đơn hàng",
  },
  {
    description: "Thông tin giao hàng và phí vận chuyển",
    icon: Truck,
    key: "shipping-info",
    steps: [
      "Đơn hàng được xử lý trong vòng 1–2 ngày làm việc.",
      "Phí giao hàng được tính tự động theo tỉnh/thành bạn chọn.",
      "Bạn sẽ nhận được thông báo khi đơn hàng được giao cho đơn vị vận chuyển.",
      "Vùng sâu, vùng xa có thể mất thêm 2–3 ngày so với khu vực trung tâm.",
    ],
    title: "Thông tin giao hàng",
  },
  {
    description: "Đổi trả và hoàn tiền",
    icon: RefreshCw,
    key: "return-policy",
    steps: [
      "Kiểm tra hàng ngay khi nhận, sản phẩm tươi sống chỉ đổi trong 24 giờ.",
      "Liên hệ bộ phận hỗ trợ kèm mã đơn hàng và hình ảnh sản phẩm.",
      "Chúng tôi xác nhận yêu cầu trong vòng 24 giờ làm việc.",
      "Sản phẩm được đổi hoặc hoàn tiền theo phương thức bạn đã thanh toán.",
    ],
    title: "Đổi trả & hoàn tiền",
  },
  {
    description: "Liên hệ bộ phận hỗ trợ khách hàng",
    icon: HelpCircle,
    key: "contact",
    steps: [
      "Tổng đài: 0123-456-789 (8:00 – 21:00 mỗi ngày).",
      "Email: hotro@lili.vn — phản hồi trong vòng 24 giờ.",
      "Cung cấp mã đơn hàng để được xử lý nhanh hơn.",
      "Theo dõi đơn hàng ngay tại mục “Theo dõi đơn hàng” ở thanh bên.",
    ],
    title: "Liên hệ chúng tôi",
  },
];

const DEFAULT_KEY = "place-order";

export default function Support({ page }) {
  const activeKey = topics.some((topic) => topic.key === page)
    ? page
    : DEFAULT_KEY;
  const activeTopic =
    topics.find((topic) => topic.key === activeKey) ?? topics[0];

  return (
    <div className="space-y-4 min-[400px]:space-y-6">
      <div className="space-y-2">
        <h1 className="text-balance font-bold text-slate-900 text-xl sm:text-3xl min-[400px]:text-2xl dark:text-slate-100">
          Trung tâm hỗ trợ
        </h1>
        <p className="break-words text-slate-600 text-sm sm:text-base dark:text-slate-400">
          Chọn chủ đề bên dưới để xem hướng dẫn chi tiết từng bước.
        </p>
      </div>

      <div className="grid gap-3 sm:gap-6 md:grid-cols-3 min-[400px]:gap-4">
        <nav className="space-y-2">
          {topics.map((topic) => {
            const Icon = topic.icon;
            const isActive = topic.key === activeKey;
            return (
              <Link
                className={cn(
                  "flex items-center gap-2.5 rounded-lg border p-2.5 text-sm transition-all min-[400px]:gap-3 min-[400px]:p-3",
                  isActive
                    ? "border-lime-600 bg-lime-50 font-medium text-lime-700 dark:bg-lime-950/40 dark:text-lime-300"
                    : "border-slate-200 bg-white text-slate-700 hover:border-lime-400 hover:text-lime-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
                )}
                href={`/support?page=${topic.key}`}
                key={topic.key}
              >
                <Icon className="shrink-0" size={18} />
                <span className="truncate">{topic.title}</span>
              </Link>
            );
          })}
        </nav>

        <div className="md:col-span-2">
          <Card className="bg-white dark:bg-slate-800 max-[400px]:[--card-spacing:--spacing(4)]">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">
                {activeTopic.title}
              </CardTitle>
              <p className="break-words text-slate-500 text-sm dark:text-slate-400">
                {activeTopic.description}
              </p>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 min-[400px]:space-y-4">
                {activeTopic.steps.map((step, index) => (
                  <li className="flex gap-2.5 min-[400px]:gap-3" key={step}>
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-600 font-semibold text-white text-xs min-[400px]:h-6 min-[400px]:w-6">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="break-words text-slate-700 text-sm dark:text-slate-300">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
