import Pricing from "@/components/front-end/pricing";

export const metadata = {
  description:
    "Bảng giá dành cho nông dân: chọn gói dịch vụ phù hợp trước khi đăng ký bán hàng trên nền tảng.",
  title: "Bảng giá cho nông dân | LiLi",
};

export default function FarmerPricingPage() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <Pricing />
    </div>
  );
}
