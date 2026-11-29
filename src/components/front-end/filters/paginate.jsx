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
            aria-disabled={firstPage === 1}
            href={buildHref(pathname, searchParams, prevPage)}
          />
        </PaginationItem>
        {pages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href={buildHref(pathname, searchParams, page)}
              isActive={page === firstPage}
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
                  href={buildHref(pathname, searchParams, totalPages)}
                  isActive={totalPages === firstPage}
                >
                  {totalPages}
                </PaginationLink>
              </PaginationItem>
            )}
          </>
        )}
        <PaginationItem>
          <PaginationNext
            aria-disabled={firstPage === totalPages}
            href={buildHref(pathname, searchParams, nextPage)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
