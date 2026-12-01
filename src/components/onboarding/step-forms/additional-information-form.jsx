"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { z } from "zod";
import {
  errorClass,
  inputClass,
  labelClass,
} from "@/components/checkout/field-styles";
import ImageInput from "@/components/form-inputs/ImageInput";
import { uploadFile } from "@/lib/upload-file";
import {
  setCurrentStep,
  updateOnboardingFormData,
} from "@/store/onboardingSlice";
import NavButtons from "../nav-buttons";

const additionalInformationSchema = z.object({
  notes: z.string().trim().optional(),
  paymentTerms: z.string().trim().optional(),
});

export default function AdditionalInformationForm() {
  const dispatch = useDispatch();
  const currentStep = useSelector((state) => state.onboarding.currentStep);
  const existingFormData = useSelector(
    (state) => state.onboarding.onboardingFormData,
  );

  // Có thể là chuỗi URL (đã tải lên) hoặc File (mới chọn)
  const [imageUrl, setImageUrl] = useState(
    existingFormData.profileImageUrl ?? "",
  );
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      notes: existingFormData.notes ?? "",
      paymentTerms: existingFormData.paymentTerms ?? "",
    },
    resolver: zodResolver(additionalInformationSchema),
  });

  const processData = async (data) => {
    setIsUploading(true);
    try {
      let profileImageUrl = typeof imageUrl === "string" ? imageUrl : "";
      if (imageUrl && typeof imageUrl === "object") {
        profileImageUrl = await uploadFile(imageUrl, "image");
      }

      dispatch(updateOnboardingFormData({ ...data, profileImageUrl }));
      dispatch(setCurrentStep(currentStep + 1));
    } catch {
      toast.error("Không thể tải ảnh lên, vui lòng thử lại");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(processData)}>
      <h2 className="mb-4 font-semibold text-lg text-lime-600 dark:text-lime-400">
        Bước 3 — Thông tin bổ sung
      </h2>

      <div className="space-y-4">
        <ImageInput
          imageUrl={typeof imageUrl === "string" ? imageUrl : null}
          label="Ảnh đại diện trang trại"
          loading={isUploading}
          onFileChange={setImageUrl}
        />

        <div>
          <label className={labelClass} htmlFor="paymentTerms">
            Điều khoản thanh toán
          </label>
          <textarea
            aria-invalid={Boolean(errors.paymentTerms)}
            className={`${inputClass} min-h-[100px] resize-none`}
            id="paymentTerms"
            placeholder="Nhập điều khoản thanh toán"
            rows={4}
            {...register("paymentTerms")}
          />
          {errors.paymentTerms && (
            <p className={errorClass}>{errors.paymentTerms.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="notes">
            Ghi chú
          </label>
          <textarea
            aria-invalid={Boolean(errors.notes)}
            className={`${inputClass} min-h-[100px] resize-none`}
            id="notes"
            placeholder="Nhập ghi chú khác (nếu có)"
            rows={4}
            {...register("notes")}
          />
          {errors.notes && <p className={errorClass}>{errors.notes.message}</p>}
        </div>
      </div>

      <NavButtons nextLabel={isUploading ? "Đang tải ảnh..." : "Tiếp tục"} />
    </form>
  );
}
