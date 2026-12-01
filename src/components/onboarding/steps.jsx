"use client";

import { Check, ChevronRight } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCurrentStep } from "@/store/onboardingSlice";

export default function Steps({ steps }) {
  const dispatch = useAppDispatch();
  const currentStep = useAppSelector((state) => state.onboarding.currentStep);

  return (
    <nav className="mb-2">
      <ol className="flex flex-wrap items-center gap-x-0.5 gap-y-2 text-xs md:text-base min-[400px]:gap-x-1 min-[400px]:text-sm">
        <li className="flex items-center gap-0.5 min-[400px]:gap-1">
          {/* Tài khoản đã được tạo trước đó — không có link quay lại */}
          <span className="flex items-center gap-1 font-medium text-lime-600 dark:text-lime-400">
            <span className="flex size-5 items-center justify-center rounded-full bg-lime-600 text-white">
              <Check size={12} />
            </span>
            Tài khoản
          </span>
          <ChevronRight
            aria-hidden="true"
            className="text-slate-400 dark:text-slate-500"
            size={14}
          />
        </li>

        {steps.map((step, index) => {
          const isActive = step.number === currentStep;
          const isCompleted = step.number < currentStep;
          const canGoBack = step.number < currentStep;

          const labelClass = isActive
            ? "font-semibold text-lime-600 dark:text-lime-400"
            : isCompleted
              ? "font-medium text-slate-700 dark:text-slate-200"
              : "font-medium text-slate-500 dark:text-slate-400";

          return (
            <li
              className="flex items-center gap-0.5 min-[400px]:gap-1"
              key={step.number}
            >
              {canGoBack ? (
                <button
                  aria-label={`Quay lại bước ${step.number}: ${step.title}`}
                  className={`${labelClass} cursor-pointer transition-colors hover:text-lime-600 dark:hover:text-lime-400`}
                  onClick={() => dispatch(setCurrentStep(step.number))}
                  title={`Quay lại bước ${step.number}: ${step.title}`}
                  type="button"
                >
                  {step.title}
                </button>
              ) : (
                <p className={labelClass}>{step.title}</p>
              )}
              {index < steps.length - 1 && (
                <ChevronRight
                  aria-hidden="true"
                  className="text-slate-400 dark:text-slate-500"
                  size={14}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
