"use client";

import parse, { attributesToProps, domToReact } from "html-react-parser";

// Bọc bảng trong khung cuộn ngang — bảng nhiều cột sẽ tràn lề trên màn <320px
function replaceNode(domNode) {
  if (domNode.type === "tag" && domNode.name === "table") {
    return (
      <div className="my-4 overflow-x-auto">
        <table {...attributesToProps(domNode.attribs)}>
          {domToReact(domNode.children)}
        </table>
      </div>
    );
  }
  return undefined;
}

export default function TrainingHTML({ content }) {
  if (!content) return null;

  // Tailwind preflight bỏ margin/list-style mặc định → phải styling trực tiếp
  // cho h2/h3, đoạn, danh sách, bảng và blockquote của nội dung bài viết
  return (
    <div className="break-words py-6 text-slate-700 leading-relaxed min-[400px]:py-8 dark:text-slate-300 [&_blockquote]:mb-4 [&_blockquote]:border-lime-500 [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:font-bold [&_h2]:text-slate-800 [&_h2]:text-xl min-[400px]:[&_h2]:text-2xl dark:[&_h2]:text-slate-100 [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:font-semibold [&_h3]:text-lg [&_h3]:text-slate-800 dark:[&_h3]:text-slate-100 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-md [&_li]:mb-1 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_pre]:mb-4 [&_pre]:overflow-x-auto [&_table]:w-full [&_table]:text-sm [&_td]:border [&_td]:border-slate-200 [&_td]:px-3 [&_td]:py-2 dark:[&_td]:border-slate-600 [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-100 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold dark:[&_th]:border-slate-600 dark:[&_th]:bg-slate-700 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6">
      <hr className="mb-6 border-slate-200 min-[400px]:mb-8 dark:border-slate-600" />
      {parse(content, { replace: replaceNode })}
    </div>
  );
}
