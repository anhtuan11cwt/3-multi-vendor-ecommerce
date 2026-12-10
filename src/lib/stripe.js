import Stripe from "stripe";

// Client Stripe phía server (chỉ dùng secret key — không cần publishable key
// vì frontend chỉ redirect tới trang checkout của Stripe qua session.url).
// Lazy-init để các route không dùng Stripe vẫn chạy khi thiếu biến môi trường.
let stripeClient = null;

export function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error(
      "Thiếu biến môi trường STRIPE_SECRET_KEY — thêm vào .env rồi khởi động lại server",
    );
  }

  if (!stripeClient) {
    stripeClient = new Stripe(secretKey);
  }

  return stripeClient;
}
