import CommunityTrainings from "@/components/front-end/CommunityTrainings";
import { getData } from "@/lib/getData";

export default async function BlogsPage() {
  const trainingsData = await getData("trainings");
  const trainings = Array.isArray(trainingsData) ? trainingsData : [];

  return (
    <CommunityTrainings title="Đọc tất cả bài viết" trainings={trainings} />
  );
}
