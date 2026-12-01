"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";
import {
  errorClass,
  inputClass,
  labelClass,
} from "@/components/checkout/field-styles";
import ArrayItemsInput from "@/components/form-inputs/ArrayItemsInput";
import {
  setCurrentStep,
  updateOnboardingFormData,
} from "@/store/onboardingSlice";
import NavButtons from "../nav-buttons";

const farmDetailsSchema = z.object({
  landSize: z.preprocess(
    (value) => (value === "" || value === null ? undefined : value),
    z.coerce.number().positive("Diện tích phải lớn hơn 0").optional(),
  ),
  mainCrop: z.string().trim().optional(),
});

export default function FarmDetailsForm() {
  const dispatch = useDispatch();
  const currentStep = useSelector((state) => state.onboarding.currentStep);
  const existingFormData = useSelector(
    (state) => state.onboarding.onboardingFormData,
  );

  const [products, setProducts] = useState(existingFormData.products ?? []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      landSize: existingFormData.landSize ?? "",
      mainCrop: existingFormData.mainCrop ?? "",
    },
    resolver: zodResolver(farmDetailsSchema),
  });

  const processData = (data) => {
    dispatch(
      updateOnboardingFormData({
        landSize: data.landSize,
        mainCrop: data.mainCrop,
        products,
      }),
    );
    dispatch(setCurrentStep(currentStep + 1));
  };

  return (
    <form noValidate onSubmit={handleSubmit(processData)}>
      <h2 className="mb-4 font-semibold text-lg text-lime-600 dark:text-lime-400">
        Bước 2 — Chi tiết nông trại
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="landSize">
            Diện tích đất (ha)
          </label>
          <input
            aria-invalid={Boolean(errors.landSize)}
            className={inputClass}
            id="landSize"
            min="0"
            placeholder="Nhập diện tích đất"
            type="number"
            {...register("landSize")}
          />
          {errors.landSize && (
            <p className={errorClass}>{errors.landSize.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="mainCrop">
            Cây trồng chính
          </label>
          <input
            aria-invalid={Boolean(errors.mainCrop)}
            className={inputClass}
            id="mainCrop"
            placeholder="Ngô, lúa, rau màu..."
            type="text"
            {...register("mainCrop")}
          />
          {errors.mainCrop && (
            <p className={errorClass}>{errors.mainCrop.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <ArrayItemsInput
            items={products}
            itemTitle="Sản phẩm"
            setItems={setProducts}
          />
        </div>
      </div>

      <NavButtons />
    </form>
  );
}
