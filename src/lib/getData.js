// getData — gọi API nội bộ của chính ứng dụng.
//
// - Ở trình duyệt (Client Component): dùng URL tương đối "/api/..." → luôn đúng
//   với domain hiện tại, không phụ thuộc NEXT_PUBLIC_BASE_URL.
// - Ở server (Server Component / SSR): tự suy ra origin từ request hiện tại
//   (header host + x-forwarded-proto — hoạt động cả local lẫn Vercel),
//   không còn lỗi ECONNREFUSED localhost:3000.
//   Import "next/headers" phải là động vì module này được dùng cả ở client.
export async function getData(endpoint) {
  let base = "";

  if (typeof window === "undefined") {
    // Nhánh server: dynamic import để không phá client bundle
    const { headers } = await import("next/headers");
    const h = await headers();
    const host = h.get("x-forwarded-host") || h.get("host");
    if (host) {
      const proto = h.get("x-forwarded-proto") || "http";
      base = `${proto}://${host}`;
    } else {
      base = process.env.NEXT_PUBLIC_BASE_URL || "";
    }
  }

  const response = await fetch(`${base}/api/${endpoint}`);
  const data = await response.json();
  return data;
}
