"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { register } from "swiper/element/bundle";

// Đăng ký web components <swiper-container> / <swiper-slide>
register();

function getSwiper(el) {
  if (!el) return null;
  if (el.swiper) return el.swiper;
  // Fallback nếu element chưa được khởi tạo
  if (typeof el.initialize === "function") {
    el.initialize();
  }
  return el.swiper || null;
}

export default function ProductGallery({ alt = "", images = [] }) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Loại bỏ ảnh rỗng/trùng lặp
  const galleryImages = [...new Set(images.filter(Boolean))];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const handleSlideChange = () => {
      setActiveIndex(el.swiper?.activeIndex ?? 0);
    };

    el.addEventListener("slidechange", handleSlideChange);

    return () => {
      el.removeEventListener("slidechange", handleSlideChange);
    };
  }, []);

  if (galleryImages.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
        <span className="text-slate-400 dark:text-slate-500">Không có ảnh</span>
      </div>
    );
  }

  const hasMultiple = galleryImages.length > 1;

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
        <swiper-container
          className="aspect-square w-full"
          key={galleryImages.length}
          ref={containerRef}
        >
          {galleryImages.map((src, index) => (
            <swiper-slide key={src}>
              <div className="relative h-full w-full bg-slate-100 dark:bg-slate-800">
                <Image
                  alt={`${alt} — ảnh ${index + 1}`}
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  src={src}
                />
              </div>
            </swiper-slide>
          ))}
        </swiper-container>

        {hasMultiple && (
          <>
            <button
              aria-label="Ảnh trước"
              className="absolute top-1/2 left-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-slate-700 shadow-sm transition-colors hover:bg-white hover:text-lime-600 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:text-lime-400"
              onClick={() => getSwiper(containerRef.current)?.slidePrev()}
              type="button"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              aria-label="Ảnh tiếp theo"
              className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-slate-700 shadow-sm transition-colors hover:bg-white hover:text-lime-600 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:text-lime-400"
              onClick={() => getSwiper(containerRef.current)?.slideNext()}
              type="button"
            >
              <ChevronRight size={18} />
            </button>

            <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-1 font-medium text-white text-xs tabular-nums">
              {activeIndex + 1}/{galleryImages.length}
            </span>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="flex gap-1.5 overflow-x-auto pb-1 min-[400px]:gap-2">
          {galleryImages.map((src, index) => (
            <button
              aria-label={`Xem ảnh ${index + 1}`}
              className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 transition-colors min-[400px]:h-16 min-[400px]:w-16 ${
                index === activeIndex
                  ? "border-lime-500"
                  : "border-transparent hover:border-slate-300 dark:hover:border-slate-600"
              }`}
              key={src}
              onClick={() => getSwiper(containerRef.current)?.slideTo(index)}
              type="button"
            >
              <Image
                alt=""
                className="object-cover"
                fill
                sizes="64px"
                src={src}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
