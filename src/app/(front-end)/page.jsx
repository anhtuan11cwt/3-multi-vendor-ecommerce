import { getServerSession } from "next-auth";
import Categories from "@/components/front-end/Categories";
import CommunityTrainings from "@/components/front-end/CommunityTrainings";
import Hero from "@/components/front-end/Hero";
import MarketList from "@/components/front-end/MarketList";
import { authOptions } from "@/lib/authOptions";
import { getData } from "@/lib/getData";

export default async function Home() {
  const session = await getServerSession(authOptions);
  console.log("Thông tin phiên đăng nhập", session?.user);

  const categoriesData = await getData("categories");
  const categories = (
    Array.isArray(categoriesData) ? categoriesData : []
  ).filter((category) => (category.products?.length ?? 0) > 3);

  const trainingsData = await getData("trainings?pageSize=3");
  const trainings = Array.isArray(trainingsData?.items)
    ? trainingsData.items
    : [];

  return (
    <>
      <Hero />
      <MarketList />
      <Categories categories={categories} />
      <CommunityTrainings
        showSeeAll
        title="Bài viết nổi bật"
        trainings={trainings}
      />
    </>
  );
}
