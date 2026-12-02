import { Suspense } from "react";
import RegisterForm from "@/components/front-end/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  description:
    "Đăng ký làm nông dân để bán nông sản trên nền tảng thương mại điện tử LiLi.",
  title: "Đăng ký làm nông dân | LiLi",
};

export default function RegisterFarmerPage() {
  return (
    <div className="mx-auto w-full max-w-md space-y-3 min-[400px]:space-y-4">
      <Card className="max-[400px]:[--card-spacing:--spacing(4)]">
        <CardHeader>
          <CardTitle className="break-words text-center text-lg leading-snug min-[400px]:text-2xl">
            Đăng ký làm nông dân
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense>
            <RegisterForm />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
