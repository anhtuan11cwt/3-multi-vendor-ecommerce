"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";
import {
  errorClass,
  inputClass,
  labelClass,
} from "@/components/checkout/field-styles";
import {
  setCurrentStep,
  updateOnboardingFormData,
} from "@/store/onboardingSlice";
import NavButtons from "../nav-buttons";

const fullNameSchema = z
  .string()
  .trim()
  .min(1, "Họ tên không được để trống")
  .max(100, "Họ tên tối đa 100 ký tự")
  .regex(
    /^(?:[a-zA-ZÀ-ỹ]|Đ)+(?:\s+(?:[a-zA-ZÀ-ỹ]|Đ)+)*$/,
    "Họ tên chỉ được chứa chữ cái và khoảng trắng giữa các từ",
  );

const basicInformationSchema = z.object({
  contactPerson: z.string().trim().optional(),
  contactPersonPhone: z
    .string()
    .trim()
    .regex(
      /^0[35789]\d{8}$/,
      "Số điện thoại phải đúng 10 chữ số, bắt đầu bằng 0",
    )
    .optional()
    .or(z.literal("")),
  fullName: fullNameSchema,
  phone: z
    .string()
    .trim()
    .min(1, "Số điện thoại là bắt buộc")
    .regex(
      /^0[35789]\d{8}$/,
      "Số điện thoại phải đúng 10 chữ số, bắt đầu bằng 0",
    ),
  physicalAddress: z.string().trim().optional(),
});

export default function BasicInformationForm() {
  const dispatch = useDispatch();
  const currentStep = useSelector((state) => state.onboarding.currentStep);
  const existingFormData = useSelector(
    (state) => state.onboarding.onboardingFormData,
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      contactPerson: existingFormData.contactPerson ?? "",
      contactPersonPhone: existingFormData.contactPersonPhone ?? "",
      fullName: existingFormData.fullName ?? "",
      phone: existingFormData.phone ?? "",
      physicalAddress: existingFormData.physicalAddress ?? "",
    },
    resolver: zodResolver(basicInformationSchema),
  });

  const { onChange: onPhoneChange, ...phoneField } = register("phone");
  const { onChange: onContactPhoneChange, ...contactPhoneField } =
    register("contactPersonPhone");

  const handleDigitsOnly = (onChange) => (event) => {
    event.target.value = event.target.value.replace(/\D/g, "").slice(0, 10);
    onChange(event);
  };

  const processData = (data) => {
    dispatch(updateOnboardingFormData(data));
    dispatch(setCurrentStep(currentStep + 1));
  };

  return (
    <form noValidate onSubmit={handleSubmit(processData)}>
      <h2 className="mb-4 font-semibold text-lg text-lime-600 dark:text-lime-400">
        Bước 1 — Thông tin cơ bản
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="fullName">
            Họ và tên
          </label>
          <input
            aria-invalid={Boolean(errors.fullName)}
            className={inputClass}
            id="fullName"
            placeholder="Nguyễn Văn A"
            type="text"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className={errorClass}>{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            Số điện thoại
          </label>
          <input
            {...phoneField}
            aria-invalid={Boolean(errors.phone)}
            className={inputClass}
            id="phone"
            inputMode="numeric"
            maxLength={10}
            onChange={handleDigitsOnly(onPhoneChange)}
            placeholder="0912345678"
            type="tel"
          />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>

        <div>
          <label className={labelClass} htmlFor="physicalAddress">
            Địa chỉ trang trại
          </label>
          <input
            aria-invalid={Boolean(errors.physicalAddress)}
            className={inputClass}
            id="physicalAddress"
            placeholder="Số 1, đường ABC, Hà Nội"
            type="text"
            {...register("physicalAddress")}
          />
          {errors.physicalAddress && (
            <p className={errorClass}>{errors.physicalAddress.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="contactPerson">
            Người liên hệ
          </label>
          <input
            aria-invalid={Boolean(errors.contactPerson)}
            className={inputClass}
            id="contactPerson"
            placeholder="Tên người liên hệ"
            type="text"
            {...register("contactPerson")}
          />
          {errors.contactPerson && (
            <p className={errorClass}>{errors.contactPerson.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="contactPersonPhone">
            Số điện thoại liên hệ
          </label>
          <input
            {...contactPhoneField}
            aria-invalid={Boolean(errors.contactPersonPhone)}
            className={inputClass}
            id="contactPersonPhone"
            inputMode="numeric"
            maxLength={10}
            onChange={handleDigitsOnly(onContactPhoneChange)}
            placeholder="0987654321"
            type="tel"
          />
          {errors.contactPersonPhone && (
            <p className={errorClass}>{errors.contactPersonPhone.message}</p>
          )}
        </div>
      </div>

      <NavButtons />
    </form>
  );
}
