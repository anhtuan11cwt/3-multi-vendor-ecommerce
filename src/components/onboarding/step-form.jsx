"use client";

import { useSelector } from "react-redux";
import AdditionalInformationForm from "./step-forms/additional-information-form";
import BasicInformationForm from "./step-forms/basic-information-form";
import FarmDetailsForm from "./step-forms/farm-details-form";
import Summary from "./step-forms/summary";

function renderFormByStep(step, farmerId) {
  if (step === 1) return <BasicInformationForm />;
  if (step === 2) return <FarmDetailsForm />;
  if (step === 3) return <AdditionalInformationForm />;
  if (step === 4) return <Summary farmerId={farmerId} />;
  return null;
}

export default function StepForm({ farmerId }) {
  const currentStep = useSelector((state) => state.onboarding.currentStep);

  return <div>{renderFormByStep(currentStep, farmerId)}</div>;
}
