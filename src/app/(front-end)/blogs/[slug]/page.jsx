import Image from "next/image";
import { notFound } from "next/navigation";
import Categories from "@/components/front-end/Categories";
import RecentTrainings from "@/components/front-end/RecentTrainings";
import TrainingHTML from "@/components/front-end/TrainingHTML";
import { convertIsoDateToNormalDate } from "@/lib/convert-iso-date-to-normal-date";
import { getData } from "@/lib/getData";

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  let training;
  try {
    training = await getData(`trainings/training/${slug}`);
  } catch {
    training = null;
  }

  if (!training?.id) {
    notFound();
  }

  const normalDate = convertIsoDateToNormalDate(training.createdAt);

  const trainingsData = await getData("trainings");
  const allTrainings = Array.isArray(trainingsData) ? trainingsData : [];
  const recentTrainings = allTrainings.filter(
    (item) => item.id !== training.id,
  );

  let category = null;
  if (training.categoryId) {
    try {
      category = await getData(`categories/${training.categoryId}`);
    } catch {
      category = null;
    }
  }

  return (
    <>
      <div className="mx-auto w-full max-w-7xl px-3 py-6 sm:px-6 lg:px-8 min-[400px]:px-4 min-[400px]:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-7 lg:gap-8">
          <article className="min-w-0 lg:col-span-5">
            {normalDate && (
              <p className="mb-2 text-slate-500 text-sm dark:text-slate-400">
                {normalDate}
              </p>
            )}
            <h1 className="mb-4 break-words font-bold text-2xl text-slate-800 sm:text-4xl min-[400px]:text-3xl dark:text-slate-100">
              {training.title}
            </h1>
            {training.imageUrl && (
              <Image
                alt={training.title}
                className="mb-6 h-48 w-full rounded-md object-cover sm:h-80 min-[400px]:h-64"
                height={320}
                src={training.imageUrl}
                width={1200}
              />
            )}
            {training.description && (
              <p className="mb-4 text-base text-slate-600 min-[400px]:text-lg dark:text-slate-300">
                {training.description}
              </p>
            )}
            <TrainingHTML content={training.content} />
          </article>
          <div className="min-w-0 lg:col-span-2">
            <RecentTrainings recentTrainings={recentTrainings} />
          </div>
        </div>
      </div>
      {category && <Categories categories={[category]} />}
    </>
  );
}
