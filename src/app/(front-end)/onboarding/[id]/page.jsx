import { notFound } from "next/navigation";
import Onboarding from "@/components/onboarding/onboarding";
import { getData } from "@/lib/getData";

export default async function OnboardingPage({ params }) {
  const { id } = await params;

  let user = null;
  try {
    const response = await getData(`users/${id}`);
    user = response?.data ?? null;
  } catch {
    user = null;
  }

  // Không có user tương ứng → hiển thị 404
  if (!user) {
    notFound();
  }

  return <Onboarding farmerId={id} user={user} />;
}
