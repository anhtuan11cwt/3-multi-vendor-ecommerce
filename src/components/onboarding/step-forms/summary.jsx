"use client";

import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { makePostRequest } from "@/lib/api-request";
import { generateUserCode } from "@/lib/generate-user-code";
import { resetOnboarding, setCurrentStep } from "@/store/onboardingSlice";

function SummaryRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
      <dt className="shrink-0 font-medium text-slate-700 text-sm sm:w-40 dark:text-slate-300">
        {label}
      </dt>
      <dd className="min-w-0 break-words text-slate-600 text-sm dark:text-slate-400">
        {value}
      </dd>
    </div>
  );
}

export default function Summary({ farmerId }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const currentStep = useSelector((state) => state.onboarding.currentStep);
  const onboardingFormData = useSelector(
    (state) => state.onboarding.onboardingFormData,
  );

  const fullName = onboardingFormData.fullName ?? "";

  const handlePrevious = () => {
    if (currentStep > 1) {
      dispatch(setCurrentStep(currentStep - 1));
    }
  };

  async function submitData() {
    if (!farmerId) {
      toast.error("Không tìm thấy tài khoản nông dân");
      return;
    }

    const payload = {
      ...onboardingFormData,
      code: generateUserCode("LFF", fullName),
      isActive: true,
      products: onboardingFormData.products ?? [],
      profileImageUrl: onboardingFormData.profileImageUrl ?? "",
      userId: farmerId,
    };

    await makePostRequest({
      data: payload,
      endpoint: "api/farmers",
      redirect: () => router.push("/dashboard"),
      reset: () => dispatch(resetOnboarding()),
      resourceName: "Hồ sơ nông dân",
      setLoading: setIsLoading,
    });
  }

  return (
    <div>
      <h2 className="mb-4 font-semibold text-lg text-lime-600 dark:text-lime-400">
        Bước 4 — Tóm tắt thông tin
      </h2>

      <p className="mb-4 text-slate-600 text-sm dark:text-slate-400">
        Kiểm tra lại thông tin trước khi gửi. Bạn có thể quay lại các bước trước
        để chỉnh sửa.
      </p>

      <div className="space-y-4">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 sm:p-4 dark:border-slate-700 dark:bg-slate-800">
          <h3 className="mb-2 font-semibold text-slate-800 text-sm dark:text-slate-100">
            Thông tin cơ bản
          </h3>
          <dl className="space-y-1.5">
            <SummaryRow label="Họ và tên" value={fullName} />
            <SummaryRow
              label="Số điện thoại"
              value={onboardingFormData.phone}
            />
            <SummaryRow
              label="Địa chỉ"
              value={onboardingFormData.physicalAddress}
            />
            <SummaryRow
              label="Người liên hệ"
              value={onboardingFormData.contactPerson}
            />
            <SummaryRow
              label="SĐT liên hệ"
              value={onboardingFormData.contactPersonPhone}
            />
          </dl>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 sm:p-4 dark:border-slate-700 dark:bg-slate-800">
          <h3 className="mb-2 font-semibold text-slate-800 text-sm dark:text-slate-100">
            Chi tiết nông trại
          </h3>
          <dl className="space-y-1.5">
            <SummaryRow
              label="Diện tích đất"
              value={
                onboardingFormData.landSize
                  ? `${onboardingFormData.landSize} ha`
                  : ""
              }
            />
            <SummaryRow
              label="Cây trồng chính"
              value={onboardingFormData.mainCrop}
            />
            {(onboardingFormData.products?.length ?? 0) > 0 && (
              <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-3">
                <dt className="shrink-0 font-medium text-slate-700 text-sm sm:w-40 dark:text-slate-300">
                  Sản phẩm
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {onboardingFormData.products.map((product) => (
                    <span
                      className="rounded-full bg-lime-100 px-2.5 py-0.5 font-medium text-lime-800 text-xs dark:bg-lime-900 dark:text-lime-200"
                      key={product}
                    >
                      {product}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 sm:p-4 dark:border-slate-700 dark:bg-slate-800">
          <h3 className="mb-2 font-semibold text-slate-800 text-sm dark:text-slate-100">
            Thông tin bổ sung
          </h3>

          {onboardingFormData.profileImageUrl && (
            <div className="relative mb-3 h-24 w-24 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
              <Image
                alt="Ảnh đại diện trang trại"
                className="object-cover"
                fill
                sizes="96px"
                src={onboardingFormData.profileImageUrl}
              />
            </div>
          )}

          <dl className="space-y-1.5">
            <SummaryRow
              label="Điều khoản thanh toán"
              value={onboardingFormData.paymentTerms}
            />
            <SummaryRow label="Ghi chú" value={onboardingFormData.notes} />
          </dl>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        <button
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-3 font-medium text-slate-600 text-sm transition-colors hover:border-slate-400 hover:text-slate-800 sm:w-auto sm:px-6 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-slate-100"
          disabled={isLoading}
          onClick={handlePrevious}
          type="button"
        >
          <ChevronLeft size={16} />
          Quay lại
        </button>

        <button
          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-lime-600 px-3 py-3 font-medium text-sm text-white transition-colors hover:bg-lime-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-6 dark:bg-lime-600 dark:hover:bg-lime-700"
          disabled={isLoading}
          onClick={submitData}
          type="button"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              Đang gửi dữ liệu...
            </>
          ) : (
            <>
              Gửi dữ liệu
              <ChevronRight size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
