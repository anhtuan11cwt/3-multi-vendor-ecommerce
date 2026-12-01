"use client";

import { usePathname, useSearchParams } from "next/navigation";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

// Giữ nguyên toàn bộ tham số hiện có (sort, min, max, search...) khi đổi trang
function buildHref(pathname, searchParams, page) {
  const params = new URLSearchParams(searchParams.toString());
  if (page <= 1) params.delete("page");
  else params.set("page", String(page));
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

export default function Paginate({ currentPage = 1, totalPages = 1 }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const firstPage = Math.max(1, Math.min(currentPage, totalPages));
  const prevPage = Math.max(1, firstPage - 1);
  const nextPage = Math.min(totalPages, firstPage + 1);

  const isFirstPage = firstPage <= 1;
  const isLastPage = firstPage >= totalPages;

  // Chặn điều hướng khi bấm nút ở ranh giới (trang đầu / trang cuối)
  // hoặc bấm vào số trang đang xem — tránh refetch vô ích
  const preventIfDisabled = (disabled) => (event) => {
    if (disabled) event.preventDefault();
  };

  // Tối đa 3 số trang hiển thị: 1 2 3 ... (trang cuối) khi totalPages > 3
  const pages =
    totalPages <= 3
      ? Array.from({ length: totalPages }, (_, index) => index + 1)
      : [1, 2, 3];

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            aria-disabled={isFirstPage}
            className={
              isFirstPage ? "pointer-events-none opacity-50" : undefined
            }
            href={buildHref(pathname, searchParams, prevPage)}
            onClick={preventIfDisabled(isFirstPage)}
          />
        </PaginationItem>
        {pages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              aria-disabled={page === firstPage}
              className={page === firstPage ? "pointer-events-none" : undefined}
              href={buildHref(pathname, searchParams, page)}
              isActive={page === firstPage}
              onClick={preventIfDisabled(page === firstPage)}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        {totalPages > 3 && (
          <>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            {!pages.includes(totalPages) && (
              <PaginationItem>
                <PaginationLink
                  aria-disabled={totalPages === firstPage}
                  className={
                    totalPages === firstPage ? "pointer-events-none" : undefined
                  }
                  href={buildHref(pathname, searchParams, totalPages)}
                  isActive={totalPages === firstPage}
                  onClick={preventIfDisabled(totalPages === firstPage)}
                >
                  {totalPages}
                </PaginationLink>
              </PaginationItem>
            )}
          </>
        )}
        <PaginationItem>
          <PaginationNext
            aria-disabled={isLastPage}
            className={
              isLastPage ? "pointer-events-none opacity-50" : undefined
            }
            href={buildHref(pathname, searchParams, nextPage)}
            onClick={preventIfDisabled(isLastPage)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
