import { render } from "@react-email/render";
import nodemailer from "nodemailer";
import EmailTemplate from "@/components/EmailTemplate";

/**
 * Gửi email HTML dùng chung template (EmailTemplate).
 * Bọc try/catch ngoài hàm gọi: lỗi email không được làm hỏng
 * thao tác chính (duyệt tài khoản, xác thực...).
 */
export async function sendMail({
  description,
  linkText = "Mở liên kết",
  name = "",
  redirectUrl = "/",
  subject,
  to,
}) {
  const transporter = nodemailer.createTransport({
    auth: {
      pass: process.env.GMAIL_APP_PASSWORD,
      user: process.env.GMAIL_USER,
    },
    service: "gmail",
  });

  const html = await render(
    EmailTemplate({
      description,
      linkText,
      name,
      redirectUrl,
      subject,
    }),
  );

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.GMAIL_USER,
    html,
    subject,
    to,
  });
}
