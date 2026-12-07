"use client";

import parse from "html-react-parser";

export default function TrainingHTML({ content }) {
  if (!content) return null;

  return (
    <div className="break-words py-6 text-slate-700 leading-relaxed min-[400px]:py-8 dark:text-slate-300 [&_img]:h-auto [&_img]:max-w-full [&_ol]:list-disc [&_pre]:overflow-x-auto [&_table]:max-w-full [&_ul]:list-disc">
      <hr className="mb-6 border-slate-200 min-[400px]:mb-8 dark:border-slate-600" />
      {parse(content)}
    </div>
  );
}
