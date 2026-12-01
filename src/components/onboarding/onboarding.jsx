"use client";

import StepForm from "./step-form";
import Steps from "./steps";

const steps = [
  { number: 1, title: "Thông tin cơ bản" },
  { number: 2, title: "Chi tiết nông trại" },
  { number: 3, title: "Thông tin bổ sung" },
  { number: 4, title: "Tóm tắt" },
];

export default function Onboarding({ farmerId, user }) {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="font-bold text-2xl">Hồ sơ nông dân</h1>
        <p className="text-slate-600 dark:text-slate-400">
          Hoàn tất thông tin trang trại của bạn trong 4 bước
        </p>
        {user?.name && (
          <p className="text-lg">
            Xin chào <span className="font-semibold">{user.name}</span>
          </p>
        )}
      </div>

      <Steps steps={steps} />

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-700 dark:bg-slate-800">
        <StepForm farmerId={farmerId} />
      </div>
    </div>
  );
}
