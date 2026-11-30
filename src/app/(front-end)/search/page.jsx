import Filter, { PAGE_SIZE } from "@/components/front-end/filters/filter";
import { getData } from "@/lib/getData";

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default async function SearchPage({ searchParams }) {
  const { search = "", page, sort, min, max } = await searchParams;

  const query = typeof search === "string" ? search.trim() : "";
  const requestedPage = Number.parseInt(page, 10) || 1;

  const label = query
    ? `Kết quả tìm kiếm — ${capitalize(query)}`
    : "Tìm kiếm sản phẩm";

  // Ghép tham số tích lũy: từ khóa + lọc giá + sắp xếp + phân trang
  const apiQuery = new URLSearchParams();
  if (query) apiQuery.set("search", query);
  if (sort) apiQuery.set("sort", sort);
  if (min) apiQuery.set("min", min);
  if (max) apiQuery.set("max", max);
  apiQuery.set("page", String(requestedPage));
  apiQuery.set("pageSize", String(PAGE_SIZE));

  const data = await getData(`products?${apiQuery}`);

  const items = Array.isArray(data?.items) ? data.items : [];
  const total = Number.isFinite(data?.total) ? data.total : items.length;
  // API tự động giới hạn về trang hợp lệ khi page vượt quá tổng số trang
  const currentPage = Number.isFinite(data?.page) ? data.page : requestedPage;

  return (
    <div>
      <h1 className="sr-only">{label}</h1>
      <Filter
        currentPage={currentPage}
        label={label}
        products={items}
        searchQuery={query}
        totalProductCount={total}
      />
    </div>
  );
}
