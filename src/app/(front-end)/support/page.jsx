import Support from "@/components/front-end/support";

export const metadata = {
  description:
    "Trung tâm hỗ trợ khách hàng: hướng dẫn đặt hàng, theo dõi đơn hàng, thanh toán, đổi trả và liên hệ.",
  title: "Hỗ trợ khách hàng | LiLi",
};

export default async function SupportPage({ searchParams }) {
  const { page } = await searchParams;

  return <Support page={page} />;
}
