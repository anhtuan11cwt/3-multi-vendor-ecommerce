import { createSlice } from "@reduxjs/toolkit";

const onboardingSlice = createSlice({
  initialState: {
    currentStep: 1,
    onboardingFormData: {},
  },
  name: "onboarding",
  reducers: {
    resetOnboarding(state) {
      state.currentStep = 1;
      state.onboardingFormData = {};
    },
    setCurrentStep(state, action) {
      state.currentStep = action.payload;
    },
    updateOnboardingFormData(state, action) {
      state.onboardingFormData = {
        ...state.onboardingFormData,
        ...action.payload,
      };
    },
  },
});

export const { resetOnboarding, setCurrentStep, updateOnboardingFormData } =
  onboardingSlice.actions;
export default onboardingSlice.reducer;
