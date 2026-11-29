import Filter from "@/components/front-end/filters/filter";
import { getData } from "@/lib/getData";

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default async function SearchPage({ searchParams }) {
  const { search = "", page, sort, min, max } = await searchParams;

  const query = typeof search === "string" ? search.trim() : "";
  const currentPage = Number.parseInt(page, 10) || 1;

  const label = query
    ? `Kết quả tìm kiếm — ${capitalize(query)}`
    : "Tìm kiếm sản phẩm";

  // Ghép tham số tích lũy: từ khóa + lọc giá + sắp xếp
  const apiQuery = new URLSearchParams();
  if (query) apiQuery.set("search", query);
  if (sort) apiQuery.set("sort", sort);
  if (min) apiQuery.set("min", min);
  if (max) apiQuery.set("max", max);
  const queryString = apiQuery.toString();

  const products = await getData(
    `products${queryString ? `?${queryString}` : ""}`,
  );

  return (
    <div>
      <h1 className="sr-only">{label}</h1>
      <Filter
        currentPage={currentPage}
        label={label}
        products={Array.isArray(products) ? products : []}
        searchQuery={query}
      />
    </div>
  );
}
