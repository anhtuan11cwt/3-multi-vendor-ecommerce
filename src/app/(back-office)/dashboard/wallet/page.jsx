import { getServerSession } from "next-auth";
import Heading from "@/components/back-office/heading";
import { authOptions } from "@/lib/authOptions";
import AdminWallet from "./admin-wallet";
import FarmerWallet from "./farmer-wallet";

// Ví tiền — 1 trang 2 vai trò: nông dân thấy ví của mình,
// quản trị viên thấy yêu cầu rút tiền + số dư toàn bộ nông dân.
export default async function WalletPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <Heading title="Ví tiền" />
        <div className="rounded-md border p-8 text-center text-muted-foreground max-[319px]:p-5">
          Vui lòng đăng nhập để xem ví tiền.
        </div>
      </div>
    );
  }

  const role = session.user.role;

  if (role === "ADMIN") {
    return (
      <div className="space-y-4 max-[319px]:space-y-3 sm:space-y-6">
        <Heading title="Ví tiền" />
        <AdminWallet />
      </div>
    );
  }

  if (role === "FARMER") {
    return (
      <div className="space-y-4 max-[319px]:space-y-3 sm:space-y-6">
        <Heading title="Ví tiền" />
        <FarmerWallet userId={session.user.id} />
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <Heading title="Ví tiền" />
      <div className="rounded-md border p-8 text-center text-muted-foreground max-[319px]:p-5">
        Ví tiền chỉ dành cho nông dân và quản trị viên.
      </div>
    </div>
  );
}
