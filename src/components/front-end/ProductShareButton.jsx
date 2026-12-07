"use client";

import { Check, Copy, Share2, X } from "lucide-react";
import { useState } from "react";
import {
  EmailIcon,
  EmailShareButton,
  FacebookIcon,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  WhatsappIcon,
  WhatsappShareButton,
  XIcon,
  XShareButton,
} from "react-share";

export default function ProductShareButton({ product }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!product?.slug) return null;

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (typeof window !== "undefined" ? window.location.origin : "");
  const shareUrl = `${baseUrl}/products/${product.slug}`;
  const shareTitle = product.title || "Sản phẩm";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buttonStyle =
    "flex flex-col items-center gap-1 rounded-md p-3 transition-all duration-200 hover:bg-slate-50 dark:hover:bg-slate-700";
  const labelClass = "text-slate-700 text-xs dark:text-slate-300";

  return (
    <>
      <button
        aria-label="Chia sẻ sản phẩm"
        className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 font-medium text-slate-600 text-sm transition-all hover:bg-slate-50 min-[400px]:px-4 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
        onClick={() => setOpen(true)}
        type="button"
      >
        <Share2 className="h-4 w-4" />
        Chia sẻ
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <button
            aria-label="Đóng"
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
            type="button"
          />

          <div className="relative mx-3 w-full max-w-lg rounded-lg bg-white shadow-xl min-[400px]:mx-4 dark:bg-slate-800">
            <div className="flex items-center justify-between border-b px-3 py-3 min-[400px]:px-4 dark:border-gray-600">
              <div>
                <h2 className="font-semibold text-lg text-slate-900 dark:text-slate-100">
                  Chia sẻ sản phẩm
                </h2>
                <p className="text-slate-500 text-sm dark:text-slate-400">
                  Chia sẻ sản phẩm này với người khác
                </p>
              </div>
              <button
                aria-label="Đóng"
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
                onClick={() => setOpen(false)}
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 p-3 min-[400px]:grid-cols-3 min-[400px]:gap-4 min-[400px]:p-6">
              <WhatsappShareButton
                className={buttonStyle}
                title={shareTitle}
                url={shareUrl}
              >
                <WhatsappIcon className="h-8 w-8 rounded-full" size={32} />
                <span className={labelClass}>WhatsApp</span>
              </WhatsappShareButton>

              <FacebookShareButton
                className={buttonStyle}
                quote={shareTitle}
                url={shareUrl}
              >
                <FacebookIcon className="h-8 w-8 rounded-full" size={32} />
                <span className={labelClass}>Facebook</span>
              </FacebookShareButton>

              <XShareButton
                className={buttonStyle}
                title={shareTitle}
                url={shareUrl}
              >
                <XIcon className="h-8 w-8 rounded-full" size={32} />
                <span className={labelClass}>X (Twitter)</span>
              </XShareButton>

              <LinkedinShareButton
                className={buttonStyle}
                summary={shareTitle}
                title={shareTitle}
                url={shareUrl}
              >
                <LinkedinIcon className="h-8 w-8 rounded-full" size={32} />
                <span className={labelClass}>LinkedIn</span>
              </LinkedinShareButton>

              <EmailShareButton
                className={buttonStyle}
                subject={shareTitle}
                url={shareUrl}
              >
                <EmailIcon className="h-8 w-8 rounded-full" size={32} />
                <span className={labelClass}>Email</span>
              </EmailShareButton>

              <button
                className={buttonStyle}
                onClick={handleCopy}
                type="button"
              >
                {copied ? (
                  <Check
                    className="h-8 w-8 rounded-full bg-lime-100 p-1.5 text-lime-700"
                    size={32}
                  />
                ) : (
                  <Copy
                    className="h-8 w-8 rounded-full bg-slate-100 p-1.5 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                    size={32}
                  />
                )}
                <span className={labelClass}>
                  {copied ? "Đã sao chép" : "Sao chép liên kết"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
